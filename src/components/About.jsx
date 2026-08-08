import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const ServiceCard = ({ index, title, icon, description }) => (
  <Tilt className="xs:w-[260px] w-full">
    <motion.div
      variants={fadeIn("right", "spring", index * 0.25, 0.75)}
      className="w-full p-[1px] rounded-[24px] bg-gradient-to-b from-white/15 via-white/5 to-transparent shadow-xl"
    >
      <div
        options={{
          max: 25,
          scale: 1.02,
          speed: 400,
        }}
        className="glass-card glass-card-hover rounded-[24px] py-8 px-6 min-h-[290px] flex flex-col justify-between items-center text-center group"
      >
        <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center p-3 group-hover:scale-110 transition-transform duration-300 shadow-glow">
          <img
            src={icon}
            alt={title}
            className="w-10 h-10 object-contain"
          />
        </div>

        <div className="my-4">
          <h3 className="text-white text-[20px] font-bold tracking-tight mb-2 group-hover:text-accent-cyan transition-colors">
            {title}
          </h3>
          <p className="text-secondary text-[13px] leading-relaxed">
            {description}
          </p>
        </div>

        <div className="w-12 h-1 rounded-full bg-accent/40 group-hover:w-20 group-hover:bg-accent-cyan transition-all duration-300" />
      </div>
    </motion.div>
  </Tilt>
);

const About = () => {
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          Introduction
        </p>
        <h2 className={styles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className="mt-4 text-secondary text-[17px] max-w-3xl leading-[30px]"
      >
        I am a versatile <span className="text-white font-semibold">Full Stack & Mobile Engineer</span> with 5+ years of experience delivering robust web platforms, cross-platform mobile apps, and scalable RESTful backends. My core expertise spans <span className="text-accent-cyan font-medium">React</span>, <span className="text-accent-cyan font-medium">React Native</span>, <span className="text-accent-cyan font-medium">Node.js</span>, <span className="text-accent-cyan font-medium">TypeScript</span>, and database architectures (<span className="text-white font-medium">MongoDB, PostgreSQL</span>). I am passionate about clean code, high performance, and transforming ambitious product ideas into exceptional digital experiences.
      </motion.p>

      <div className="mt-14 flex flex-wrap justify-center gap-7">
        {services.map((service, index) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
