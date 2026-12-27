import React from "react";
import { profile, services } from "../constants";

const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial left column */}
          <div className="lg:col-span-5">
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
            >
              Full-Stack Craft &amp; Systems Architecture
            </h2>
            <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-ink-secondary max-w-[54ch] text-pretty">
              {profile.overview}
            </p>
            <div className="mt-7 pt-6 border-t border-hairline flex flex-wrap gap-x-8 gap-y-3 text-xs font-mono text-ink-muted">
              <span>API Design &amp; RBAC</span>
              <span>Microservices &amp; Queues</span>
              <span>Web &amp; Mobile Delivery</span>
            </div>
          </div>

          {/* 2x2 Architectural Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-hairline bg-[#111317]/88">
            {services.map((service, idx) => (
              <article
                key={service.title}
                className={`p-6 sm:p-7 flex flex-col justify-between gap-5 ${
                  idx % 2 === 1 ? "sm:border-l border-hairline" : ""
                } ${idx >= 2 ? "border-t border-hairline" : ""} ${
                  idx === 1 ? "border-t sm:border-t-0 border-hairline" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] text-brass">
                    {service.layer}
                  </span>
                  <img
                    src={service.icon}
                    alt=""
                    aria-hidden="true"
                    width={24}
                    height={24}
                    loading="lazy"
                    className="w-6 h-6 object-contain opacity-75 grayscale"
                  />
                </div>

                <div>
                  <h3 className="font-display text-lg font-semibold text-ink tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
