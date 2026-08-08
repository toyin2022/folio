import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";

const ExperienceCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "rgba(21, 16, 48, 0.75)",
        backdropFilter: "blur(12px)",
        color: "#fff",
        borderRadius: "24px",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
        padding: "2rem",
      }}
      contentArrowStyle={{ borderRight: "10px solid rgba(21, 16, 48, 0.85)" }}
      date={experience.date}
      dateClassName="text-accent-cyan font-medium text-sm md:text-base px-2"
      iconStyle={{ background: experience.iconBg || "#151030", boxShadow: "0 0 0 4px #915eff" }}
      icon={
        <div className="flex justify-center items-center w-full h-full p-2">
          <img
            src={experience.icon}
            alt={experience.company_name}
            className="w-[70%] h-[70%] object-contain"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>
      }
    >
      <div>
        <h3 className="text-white text-[22px] font-bold tracking-tight">{experience.title}</h3>
        {experience.company_url ? (
          <a
            href={experience.company_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-cyan hover:text-white text-[15px] font-semibold mt-1 inline-flex items-center gap-1.5 hover:underline transition-colors"
            style={{ margin: 0 }}
          >
            <span>{experience.company_name}</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        ) : (
          <p
            className="text-accent-cyan text-[15px] font-semibold mt-1"
            style={{ margin: 0 }}
          >
            {experience.company_name}
          </p>
        )}
      </div>

      <ul className="mt-5 list-disc ml-5 space-y-2.5">
        {experience.points.map((point, index) => (
          <li
            key={`experience-point-${index}`}
            className="text-secondary text-[14px] leading-relaxed pl-1"
          >
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  return (
    <>
      <motion.div variants={textVariant()} className="text-center flex flex-col items-center">
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          Career Journey
        </p>
        <h2 className={styles.sectionHeadText}>Work Experience.</h2>
        <p className="mt-3 text-secondary text-[16px] max-w-2xl text-center">
          My professional engineering experience across tech startups, digital agencies, and independent projects.
        </p>
      </motion.div>

      <div className="mt-14 flex flex-col">
        <VerticalTimeline lineColor="rgba(145, 94, 255, 0.3)">
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
