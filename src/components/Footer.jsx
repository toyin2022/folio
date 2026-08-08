import React from "react";

const Footer = () => {
  return (
    <footer className="w-full py-8 bg-[#050816] border-t border-white/10 text-secondary text-sm">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div>
          <p className="text-white font-bold text-base">Toyin Oni</p>
          <p className="text-xs text-secondary mt-0.5">
            Full Stack Web Developer & Mobile Engineer
          </p>
        </div>

        <p className="text-xs text-secondary/80">
          &copy; {new Date().getFullYear()} Toyin Oni. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/toyin2022"
            target="_blank"
            rel="noopener noreferrer"
            className="text-secondary hover:text-white transition-colors"
            aria-label="GitHub"
          >
            GitHub
          </a>
          <a
            href="mailto:sheriffdeenoluwatoyinoni@gmail.com"
            className="text-secondary hover:text-white transition-colors"
            aria-label="Email"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
