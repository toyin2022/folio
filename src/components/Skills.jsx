import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";
import { skills } from "../constants";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { textVariant, fadeIn } from "../utils/motion";

const Skills = () => {
  return (
    <>
      <motion.div variants={textVariant()} className="text-center flex flex-col items-center">
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          Technical Proficiency
        </p>
        <h2 className={styles.sectionHeadText}>Skills & Technologies.</h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl text-center">
          Core technologies and frameworks I leverage daily to engineer high-quality web applications, mobile apps, and backend services.
        </p>
      </motion.div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        {skills.map((category, index) => (
          <motion.div
            key={`skill-cat-${index}`}
            variants={fadeIn("up", "spring", index * 0.2, 0.75)}
            className="w-full"
          >
            <Tilt options={{ max: 12, scale: 1.01, speed: 400 }} className="w-full h-full">
              <div className="glass-card glass-card-hover rounded-3xl border border-white/10 p-6 sm:p-8 h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-accent to-accent-cyan" />
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide">
                      {category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((item, idx) => (
                      <div
                        key={`skill-item-${idx}`}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 hover:bg-white/10 hover:border-accent/40 hover:scale-105 transition-all duration-200 shadow-sm group"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-6 w-6 object-contain group-hover:rotate-6 transition-transform"
                          onError={(e) => {
                            e.target.style.display = "none";
                          }}
                        />
                        <span className="text-white text-sm font-medium whitespace-nowrap">
                          {item.name}
                        </span>
                        {item.level && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/20 text-accent-cyan font-semibold border border-accent/30">
                            {item.level}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Tilt>
          </motion.div>
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(Skills, "skills");
