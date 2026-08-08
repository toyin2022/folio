import { motion } from "framer-motion";
import { styles } from "../styles";

const Hero = () => {
  const stats = [
    { label: "Years Experience", value: "5+" },
    { label: "Live Web & Mobile Apps", value: "5+" },
    { label: "Production Backends", value: "10+" },
    { label: "Client Satisfaction", value: "100%" },
  ];

  return (
    <section className="relative w-full min-h-screen mx-auto flex flex-col justify-between pt-28 pb-12 overflow-hidden">
      {/* Background Glow Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-accent-cyan/15 rounded-full blur-3xl pointer-events-none" />

      <div
        className={`${styles.paddingX} max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 z-10 w-full flex-1 my-auto`}
      >
        <div className="flex flex-row items-start gap-6 max-w-3xl">
          <div className="flex flex-col justify-center items-center mt-3">
            <div className="w-5 h-5 rounded-full bg-accent shadow-glow" />
            <div className="w-1 sm:h-96 h-60 bg-gradient-to-b from-accent via-accent-cyan to-transparent rounded-full" />
          </div>

          <div className="flex flex-col justify-center gap-6">
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs sm:text-sm font-medium text-accent-cyan w-fit backdrop-blur-md">
              <span>Active</span>
            </div>

            <h1 className={`${styles.heroHeadText} text-white tracking-tight`}>
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-accent via-accent-cyan to-accent-emerald bg-clip-text text-transparent">
                Toyin
              </span>
            </h1>

            <p className={`${styles.heroSubText} text-secondary leading-relaxed max-w-2xl`}>
              Experienced <span className="text-white font-semibold">Backend & Full-Stack Systems Engineer</span> with <span className="text-accent-cyan font-semibold">5+ years</span> of expertise architecting high-throughput <span className="text-accent-cyan font-medium">Node.js / Express</span> RESTful microservices, <span className="text-accent-cyan font-medium">MongoDB / PostgreSQL</span> data architectures, and cross-platform <span className="text-white font-medium">React & React Native</span> applications.
            </p>

            {/* Single Download CV Button */}
            <div className="pt-2">
              <a
                href="/Sheriffdeen_Oni_Resume.pdf"
                download="Sheriffdeen_Oni_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-accent via-[#7a4fdc] to-accent-cyan text-white font-bold text-base rounded-2xl shadow-glow hover:shadow-glow-cyan hover:scale-105 transition-all duration-300 transform group"
              >
                <span>Download CV</span>
                <svg
                  className="w-5 h-5 group-hover:translate-y-0.5 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4 w-full lg:w-auto">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center min-w-[140px] sm:min-w-[160px]"
            >
              <span className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-accent via-accent-cyan to-white bg-clip-text text-transparent">
                {stat.value}
              </span>
              <span className="text-xs sm:text-sm text-secondary font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Down Button */}
      <div className="w-full flex justify-center items-center z-10 pt-6">
        <a href="#about" className="group">
          <div className="w-[32px] h-[56px] rounded-3xl border-2 border-secondary/60 group-hover:border-accent flex justify-center items-start p-1.5 transition-colors">
            <motion.div
              animate={{
                y: [0, 20, 0],
              }}
              transition={{
                duration: 1.8,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-2.5 h-2.5 rounded-full bg-accent mb-1 shadow-glow"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
