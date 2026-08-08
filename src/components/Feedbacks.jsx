import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.25, 0.75)}
    className="glass-card glass-card-hover p-8 rounded-3xl sm:w-[340px] w-full flex flex-col justify-between border border-white/10"
  >
    <div>
      <span className="text-accent text-5xl font-serif leading-none opacity-80 select-none block mb-2">
        “
      </span>
      <p className="text-white tracking-wide text-[15px] leading-relaxed italic">
        {testimonial}
      </p>
    </div>

    <div className="mt-8 pt-4 border-t border-white/10 flex justify-between items-center gap-4">
      <div className="flex-1 flex flex-col">
        <p className="text-white font-bold text-[15px] flex items-center gap-1">
          <span className="text-accent-cyan">@</span> {name}
        </p>
        <p className="mt-0.5 text-secondary text-[12px]">
          {designation} &bull; <span className="text-white/80">{company}</span>
        </p>
      </div>

      <div className="w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-accent to-accent-cyan flex-shrink-0">
        <img
          src={image}
          alt={`feedback_by-${name}`}
          className="w-full h-full rounded-full object-cover"
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  return (
    <div className="mt-12 glass-card rounded-[32px] p-8 sm:p-12 border border-white/10 overflow-hidden">
      <motion.div variants={textVariant()} className="mb-10">
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          What clients & team members say
        </p>
        <h2 className={styles.sectionHeadText}>Testimonials.</h2>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-7">
        {testimonials.map((testimonial, index) => (
          <FeedbackCard key={testimonial.name} index={index} {...testimonial} />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "testimonials");
