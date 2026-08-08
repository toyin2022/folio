import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { styles } from "../styles";
import { navLinks } from "../constants";
import { menu, close } from "../assets";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      if (scrollTop > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`${
        styles.paddingX
      } w-full flex items-center py-4 fixed top-0 z-30 transition-all duration-300 ${
        scrolled
          ? "bg-[#050816]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-3 group"
          onClick={() => {
            setActive("");
            window.scrollTo(0, 0);
          }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent to-accent-cyan p-[2px] shadow-glow transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#050816] rounded-[10px] flex items-center justify-center">
              <span className="text-accent text-xl font-extrabold tracking-wider">T</span>
            </div>
          </div>
          <p className="text-white text-[18px] font-bold cursor-pointer flex items-center">
            Toyin Oni &nbsp;
            <span className="xl:block hidden text-accent-cyan text-sm font-medium">
              | Backend & Systems Engineer
            </span>
          </p>
        </Link>

        {/* Large Screens Navigation (Desktop >= 1024px) */}
        <div className="hidden lg:flex items-center gap-8">
          <ul className="list-none flex flex-row gap-6 xl:gap-8">
            {navLinks.map((nav) => (
              <li
                key={nav.id}
                className={`relative text-[15px] font-medium cursor-pointer transition-colors duration-200 ${
                  active === nav.title ? "text-white font-semibold" : "text-secondary hover:text-white"
                }`}
                onClick={() => setActive(nav.title)}
              >
                <a href={`#${nav.id}`}>{nav.title}</a>
                {active === nav.title && (
                  <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-accent to-accent-cyan rounded-full animate-pulse" />
                )}
              </li>
            ))}
          </ul>

          <a
            href="/Sheriffdeen_Oni_Resume.pdf"
            download="Sheriffdeen_Oni_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-accent to-[#7a4fdc] hover:opacity-90 transition-all duration-300 shadow-glow flex items-center gap-2"
          >
            <span>Resume</span>
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
          </a>
        </div>

        {/* Tablet & Mobile Overlay Trigger (< 1024px iPad/Tablet/Mobile) */}
        <div className="lg:hidden flex flex-1 justify-end items-center">
          <img
            src={toggle ? close : menu}
            alt="menu"
            className="w-[28px] h-[28px] object-contain cursor-pointer"
            onClick={() => setToggle(!toggle)}
          />

          <div
            className={`${
              !toggle ? "hidden" : "flex"
            } p-6 glass-card absolute top-20 right-0 mx-4 my-2 min-w-[220px] z-30 rounded-2xl border border-white/10 shadow-2xl flex-col gap-4 animate-in fade-in slide-in-from-top-5 duration-200`}
          >
            <ul className="list-none flex justify-end items-start flex-1 flex-col gap-4">
              {navLinks.map((nav) => (
                <li
                  key={nav.id}
                  className={`font-poppins font-medium cursor-pointer text-[16px] ${
                    active === nav.title
                      ? "text-accent font-semibold"
                      : "text-secondary hover:text-white"
                  }`}
                  onClick={() => {
                    setToggle(!toggle);
                    setActive(nav.title);
                  }}
                >
                  <a href={`#${nav.id}`}>{nav.title}</a>
                </li>
              ))}
            </ul>

            <a
              href="/Sheriffdeen_Oni_Resume.pdf"
              download="Sheriffdeen_Oni_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2.5 text-sm font-semibold text-white rounded-xl bg-gradient-to-r from-accent to-[#7a4fdc] shadow-glow mt-2"
            >
              Download CV
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
