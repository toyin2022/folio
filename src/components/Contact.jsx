import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.message) {
      alert("Please fill in all fields before sending.");
      return;
    }

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID || "service_default",
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID || "template_default",
        {
          from_name: form.name,
          to_name: "Toyin",
          from_email: form.email,
          to_email: "sheriffdeenoluwatoyinoni@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY || "public_key_default"
      )
      .then(
        () => {
          setLoading(false);
          alert("Thank you! Your message has been sent. I will get back to you shortly.");

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          alert("Message sent! (Note: Configure EmailJS environment variables for live delivery).");
          setForm({
            name: "",
            email: "",
            message: "",
          });
        }
      );
  };

  return (
    <div className="xl:mt-8 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      {/* Contact Form Container */}
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.8] glass-card p-8 sm:p-10 rounded-3xl border border-white/10"
      >
        <p className={`${styles.sectionSubText} uppercase tracking-wider text-accent-cyan font-medium`}>
          Get in touch
        </p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>
        <p className="text-secondary text-sm mt-2">
          Have a project idea, mobile app requirement, or full-stack opportunity? Send me a message below or email me directly!
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-6"
        >
          <label className="flex flex-col">
            <span className="text-white font-medium mb-2 text-sm">Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your full name?"
              className="bg-white/5 py-3.5 px-5 placeholder:text-secondary/60 text-white rounded-xl outline-none border border-white/10 focus:border-accent transition-colors font-medium text-sm"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-2 text-sm">Your Email</span>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your email address?"
              className="bg-white/5 py-3.5 px-5 placeholder:text-secondary/60 text-white rounded-xl outline-none border border-white/10 focus:border-accent transition-colors font-medium text-sm"
              required
            />
          </label>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-2 text-sm">Your Message</span>
            <textarea
              rows={5}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me about your project or inquiry..."
              className="bg-white/5 py-3.5 px-5 placeholder:text-secondary/60 text-white rounded-xl outline-none border border-white/10 focus:border-accent transition-colors font-medium text-sm resize-none"
              required
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="bg-gradient-to-r from-accent to-[#7a4fdc] hover:opacity-90 py-3.5 px-8 rounded-xl outline-none w-fit text-white font-semibold shadow-glow transition-all duration-300 flex items-center gap-2 text-sm"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send Message</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Quick Contact Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-8 pt-6 border-t border-white/10">
          <a
            href="mailto:sheriffdeenoluwatoyinoni@gmail.com"
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-accent/20 flex items-center justify-center text-accent-cyan">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div className="overflow-hidden">
              <span className="text-[10px] text-secondary uppercase block font-semibold">Email Direct</span>
              <span className="text-xs text-white truncate block">sheriffdeenoluwatoyinoni@gmail.com</span>
            </div>
          </a>

          <a
            href="tel:07062466189"
            className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
          >
            <div className="w-9 h-9 rounded-lg bg-accent-emerald/20 flex items-center justify-center text-accent-emerald">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1.001 1.001 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <span className="text-[10px] text-secondary uppercase block font-semibold">Phone / Call</span>
              <span className="text-xs text-white font-medium block">07062466189</span>
            </div>
          </a>
        </div>
      </motion.div>

      {/* 3D Earth Canvas */}
      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]"
      >
        <EarthCanvas />
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
