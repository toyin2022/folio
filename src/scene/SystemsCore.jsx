import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { WORLD_CHAPTERS, scrollWorldState } from "./worldConfig";

const NODE_COUNT = 84;
const RING_SPECS = [
  { radius: 2.15, tube: 0.024, yDir: 1, speed: 0.16, tiltOffset: 0.18 },
  { radius: 2.85, tube: 0.02, yDir: 0, speed: -0.11, tiltOffset: -0.24 },
  { radius: 3.55, tube: 0.017, yDir: -1, speed: 0.08, tiltOffset: 0.14 },
];

const CORE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uProgress;

  void main() {
    vLocalPos = position;
    float pulse = sin(position.y * 4.5 + uTime * 0.7 + uProgress * 1.4) * 0.025;
    vec3 displaced = position + normal * pulse;
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const CORE_FRAGMENT_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying vec3 vLocalPos;
  uniform float uTime;
  uniform float uProgress;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 2.8);

    // Subtle architectural latitude lines (restrained schematic feel)
    float bands = smoothstep(0.92, 0.99, abs(sin(vLocalPos.y * 16.0 - uProgress * 2.4)));
    float meridian = smoothstep(0.95, 0.995, abs(sin(atan(vLocalPos.z, vLocalPos.x) * 8.0 + uTime * 0.12)));

    vec3 obsidian = vec3(0.067, 0.078, 0.102);   // #11141A
    vec3 titanium = vec3(0.28, 0.32, 0.39);       // #475263
    vec3 warmBrass = vec3(0.831, 0.725, 0.588);   // #D4B996

    vec3 color = mix(obsidian, titanium, fresnel * 0.65);
    color += warmBrass * fresnel * 0.55;
    color += warmBrass * (bands * 0.18 + meridian * 0.12);

    gl_FragColor = vec4(color, 0.96);
  }
`;

function damp(current, target, lambda, dt) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function sampleChapterState(progress) {
  const maxIdx = WORLD_CHAPTERS.length - 1;
  const clamped = THREE.MathUtils.clamp(progress, 0, maxIdx);
  const idxA = Math.floor(clamped);
  const idxB = Math.min(idxA + 1, maxIdx);
  const rawT = clamped - idxA;
  // Smoothstep easing between chapter endpoints
  const t = rawT * rawT * (3 - 2 * rawT);
  return { a: WORLD_CHAPTERS[idxA], b: WORLD_CHAPTERS[idxB], t };
}

const SystemsCore = ({ isMobile }) => {
  const { camera, scene } = useThree();

  const rootRef = useRef();
  const coreMeshRef = useRef();
  const coreWireRef = useRef();
  const ringRefs = useRef([]);
  const instancedRef = useRef();
  const keyLightRef = useRef();
  const brassLightRef = useRef();

  // Reusable scratch vectors (avoid allocations inside useFrame)
  const scratch = useMemo(
    () => ({
      camPos: new THREE.Vector3(),
      camTarget: new THREE.Vector3(),
      posA: new THREE.Vector3(),
      posB: new THREE.Vector3(),
      tgtA: new THREE.Vector3(),
      tgtB: new THREE.Vector3(),
      dummy: new THREE.Object3D(),
      smoothPointer: new THREE.Vector2(0, 0),
    }),
    []
  );

  // Geometries & materials created once and disposed on unmount
  const resources = useMemo(() => {
    const coreGeo = new THREE.IcosahedronGeometry(1.12, 3);
    const coreWireGeo = new THREE.IcosahedronGeometry(1.26, 1);
    const coreShaderMat = new THREE.ShaderMaterial({
      vertexShader: CORE_VERTEX_SHADER,
      fragmentShader: CORE_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uProgress: { value: 0 },
      },
      transparent: true,
    });
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: "#D4B996",
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });

    const ringGeos = RING_SPECS.map(
      (r) => new THREE.TorusGeometry(r.radius, r.tube, 12, 96)
    );
    const ringHairlineGeos = RING_SPECS.map(
      (r) => new THREE.TorusGeometry(r.radius + 0.14, 0.0045, 6, 96)
    );
    const ringMetalMat = new THREE.MeshStandardMaterial({
      color: "#222732",
      metalness: 0.85,
      roughness: 0.34,
    });
    const ringHairlineMat = new THREE.MeshBasicMaterial({
      color: "#D4B996",
      transparent: true,
      opacity: 0.24,
    });

    const nodeGeo = new THREE.OctahedronGeometry(0.055, 0);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: "#C5CBD6",
      metalness: 0.72,
      roughness: 0.3,
    });

    // Subtle structural coordinate grid lines in deep space (1 draw call)
    const axisPositions = [];
    const extent = 6.5;
    for (let i = -3; i <= 3; i++) {
      const offset = i * 1.4;
      axisPositions.push(-extent, -2.6, offset, extent, -2.6, offset);
      axisPositions.push(offset, -2.6, -extent, offset, -2.6, extent);
    }
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(axisPositions, 3)
    );
    const gridMat = new THREE.LineBasicMaterial({
      color: "#262C38",
      transparent: true,
      opacity: 0.36,
    });

    // Deterministic node orbital parameters
    const nodeData = Array.from({ length: NODE_COUNT }, (_, i) => {
      const tier = i % 3;
      const baseRadius = RING_SPECS[tier].radius + ((i * 17) % 10) * 0.065;
      const angle = (i / NODE_COUNT) * Math.PI * 2 * 3 + tier * 0.7;
      const elevation = (tier - 1) * 0.65 + Math.sin(i * 2.13) * 0.28;
      const speed = (0.04 + (i % 7) * 0.012) * (tier === 1 ? -1 : 1);
      const scale = 0.65 + (i % 5) * 0.22;
      return { tier, baseRadius, angle, elevation, speed, scale };
    });

    return {
      coreGeo,
      coreWireGeo,
      coreShaderMat,
      coreWireMat,
      ringGeos,
      ringHairlineGeos,
      ringMetalMat,
      ringHairlineMat,
      nodeGeo,
      nodeMat,
      gridGeo,
      gridMat,
      nodeData,
    };
  }, []);

  // Explicit disposal on unmount
  useEffect(() => {
    return () => {
      resources.coreGeo.dispose();
      resources.coreWireGeo.dispose();
      resources.coreShaderMat.dispose();
      resources.coreWireMat.dispose();
      resources.ringGeos.forEach((g) => g.dispose());
      resources.ringHairlineGeos.forEach((g) => g.dispose());
      resources.ringMetalMat.dispose();
      resources.ringHairlineMat.dispose();
      resources.nodeGeo.dispose();
      resources.nodeMat.dispose();
      resources.gridGeo.dispose();
      resources.gridMat.dispose();
    };
  }, [resources]);

  // Configure initial static color/fog
  useEffect(() => {
    scene.background = new THREE.Color("#0A0B0D");
    scene.fog = new THREE.Fog("#0A0B0D", 7.5, 22.0);
  }, [scene]);

  useFrame((state, delta) => {
    if (scrollWorldState.isHidden) return;

    const dt = Math.min(delta, 1 / 30);
    const reduced = scrollWorldState.reducedMotion;
    const elapsed = reduced ? 0 : state.clock.elapsedTime;

    // 1. Update smooth progress from deterministic scroll target
    scrollWorldState.smooth = reduced
      ? scrollWorldState.exact
      : damp(scrollWorldState.smooth, scrollWorldState.exact, 5.2, dt);

    const { a, b, t } = sampleChapterState(scrollWorldState.smooth);

    // 2. Smooth pointer parallax (clamped & disabled on mobile / reduced motion)
    const targetPX = reduced || isMobile ? 0 : scrollWorldState.pointerX;
    const targetPY = reduced || isMobile ? 0 : scrollWorldState.pointerY;
    scratch.smoothPointer.x = damp(scratch.smoothPointer.x, targetPX, 4.0, dt);
    scratch.smoothPointer.y = damp(scratch.smoothPointer.y, targetPY, 4.0, dt);

    // 3. Interpolate camera position, target, and FOV
    const camA = isMobile ? a.camera.mobile : a.camera;
    const camB = isMobile ? b.camera.mobile : b.camera;

    scratch.posA.set(...camA.position);
    scratch.posB.set(...camB.position);
    scratch.tgtA.set(...camA.target);
    scratch.tgtB.set(...camB.target);

    scratch.camPos.lerpVectors(scratch.posA, scratch.posB, t);
    scratch.camTarget.lerpVectors(scratch.tgtA, scratch.tgtB, t);

    // Apply subtle pointer parallax without drifting off chapter framing
    scratch.camPos.x += scratch.smoothPointer.x * 0.42;
    scratch.camPos.y += scratch.smoothPointer.y * 0.28;

    camera.position.copy(scratch.camPos);
    camera.lookAt(scratch.camTarget);

    const nextFov = THREE.MathUtils.lerp(camA.fov, camB.fov, t);
    if (Math.abs(camera.fov - nextFov) > 0.02) {
      camera.fov = nextFov;
      camera.updateProjectionMatrix();
    }

    // 4. Interpolate world parameters
    const coreScale = THREE.MathUtils.lerp(a.world.coreScale, b.world.coreScale, t);
    const ringSpread = THREE.MathUtils.lerp(a.world.ringSpread, b.world.ringSpread, t);
    const ringTilt = THREE.MathUtils.lerp(a.world.ringTilt, b.world.ringTilt, t);
    const nodeRadius = THREE.MathUtils.lerp(a.world.nodeRadius, b.world.nodeRadius, t);

    if (scene.fog) {
      scene.fog.near = THREE.MathUtils.lerp(a.world.fogNear, b.world.fogNear, t);
      scene.fog.far = THREE.MathUtils.lerp(a.world.fogFar, b.world.fogFar, t);
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = THREE.MathUtils.lerp(
        a.world.keyIntensity,
        b.world.keyIntensity,
        t
      );
    }
    if (brassLightRef.current) {
      brassLightRef.current.intensity = THREE.MathUtils.lerp(
        a.world.brassIntensity,
        b.world.brassIntensity,
        t
      );
    }

    // 5. Animate central shader core & wireframe shell
    resources.coreShaderMat.uniforms.uTime.value = elapsed;
    resources.coreShaderMat.uniforms.uProgress.value = scrollWorldState.smooth;

    if (coreMeshRef.current) {
      coreMeshRef.current.scale.setScalar(coreScale);
      coreMeshRef.current.rotation.y = elapsed * 0.14 + scrollWorldState.smooth * 0.45;
      coreMeshRef.current.rotation.x = Math.sin(elapsed * 0.22) * 0.12 + ringTilt * 0.3;
    }

    if (coreWireRef.current) {
      coreWireRef.current.scale.setScalar(coreScale);
      coreWireRef.current.rotation.y = -elapsed * 0.09 + scrollWorldState.smooth * 0.3;
      coreWireRef.current.rotation.z = elapsed * 0.06;
    }

    // 6. Animate the 3 concentric architectural strata rings
    RING_SPECS.forEach((spec, idx) => {
      const group = ringRefs.current[idx];
      if (!group) return;
      group.position.y = spec.yDir * ringSpread;
      group.rotation.x = Math.PI * 0.46 + ringTilt + spec.tiltOffset;
      group.rotation.z = elapsed * spec.speed + scrollWorldState.smooth * (0.28 * (idx + 1));
    });

    // 7. Update InstancedMesh nodes (single draw call)
    if (instancedRef.current) {
      const { dummy } = scratch;
      for (let i = 0; i < NODE_COUNT; i++) {
        const n = resources.nodeData[i];
        const angle = n.angle + elapsed * n.speed + scrollWorldState.smooth * 0.2;
        const r = n.baseRadius * nodeRadius;
        const y = n.elevation * (0.75 + ringSpread * 0.85);
        dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
        dummy.rotation.set(elapsed * 0.25 + i, elapsed * 0.18 + i, 0);
        dummy.scale.setScalar(n.scale);
        dummy.updateMatrix();
        instancedRef.current.setMatrixAt(i, dummy.matrix);
      }
      instancedRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={rootRef} name="distributed-systems-world">
      {/* Studio lighting: restrained cool graphite + warm brushed brass */}
      <hemisphereLight args={["#2A303C", "#090A0C", 0.75]} />
      <directionalLight
        ref={keyLightRef}
        position={[6, 8, 5]}
        intensity={1.35}
        color="#F8F5F0"
      />
      <directionalLight position={[-6, -4, -4]} intensity={0.45} color="#94A3B8" />
      <pointLight
        ref={brassLightRef}
        position={[2.5, 1.5, 3.2]}
        intensity={1.15}
        distance={14}
        decay={2}
        color="#D4B996"
      />

      {/* Architectural coordinate base plane */}
      <lineSegments geometry={resources.gridGeo} material={resources.gridMat} />

      {/* Central Telemetry Core */}
      <mesh
        ref={coreMeshRef}
        geometry={resources.coreGeo}
        material={resources.coreShaderMat}
      />
      <mesh
        ref={coreWireRef}
        geometry={resources.coreWireGeo}
        material={resources.coreWireMat}
      />

      {/* Concentric Architectural Strata Rings (Frontend -> Backend -> Infra) */}
      {RING_SPECS.map((_, idx) => (
        <group
          key={idx}
          ref={(el) => {
            ringRefs.current[idx] = el;
          }}
        >
          <mesh
            geometry={resources.ringGeos[idx]}
            material={resources.ringMetalMat}
          />
          <mesh
            geometry={resources.ringHairlineGeos[idx]}
            material={resources.ringHairlineMat}
          />
        </group>
      ))}

      {/* Instanced Service Nodes (1 draw call) */}
      <instancedMesh
        ref={instancedRef}
        args={[resources.nodeGeo, resources.nodeMat, NODE_COUNT]}
        frustumCulled={false}
      />
    </group>
  );
};

export default SystemsCore;
