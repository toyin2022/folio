import React from "react";
import { testimonials } from "../constants";

const Feedbacks = () => {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="relative py-24 sm:py-28 border-t border-hairline"
    >
      <div className="max-w-editorial mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <h2
            id="testimonials-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-ink text-balance"
          >
            Endorsements
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-ink-secondary max-w-[56ch]">
            Feedback from engineering leads and founders I have built production
            systems with.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <figure
              key={item.name}
              className="panel-surface rounded-lg p-6 sm:p-7 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-[15px] leading-[1.7] text-ink">
                “{item.testimonial}”
              </blockquote>

              <figcaption className="pt-5 border-t border-hairline flex items-center gap-3.5">
                <img
                  src={item.image}
                  alt={item.name}
                  width={40}
                  height={40}
                  loading="lazy"
                  className="w-10 h-10 rounded-full object-cover border border-hairline-strong flex-shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-ink truncate">
                    {item.name}
                  </p>
                  <p className="text-xs text-ink-secondary truncate">
                    {item.designation}, {item.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Feedbacks;
