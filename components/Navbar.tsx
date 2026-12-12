"use client";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "🏠 Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certificates", href: "#certificates" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* SIRF MOBILE PE DIKHEGA - lg:hidden laga diya hai */}
      <nav className="lg:hidden absolute top-0 left-0 right-0 z-[100] flex justify-between items-center px-4 py-1 max-w-[1450px] mx-auto">
        <a href="#home" className="flex items-center" onClick={() => setOpen(false)}>
          <img src="/ma-logo.png" alt="MA - Mubarak Ali" className="h-[70px] w-auto object-contain" />
        </a>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="w-[44px] h-[44px] bg-[#00C2FF] text-black rounded-full flex items-center justify-center text-[22px] font-black shrink-0"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* MOBILE MENU */}
      {open && (
        <div className="fixed inset-0 z-[90] lg:hidden bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)}>
          <div
            className="absolute top-[95px] left-3 right-3 bg-[#0A1628] border border-white/15 rounded-[20px] p-3 flex flex-col gap-1 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {links.map((l) => (
              <a
                key={l.name}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-4 rounded-xl font-bold text-[15px] bg-white/5 border border-white/5"
              >
                {l.name}
              </a>
            ))}
            <a href="/cv.pdf" download onClick={() => setOpen(false)} className="mt-2 py-3 px-4 rounded-xl font-bold text-center bg-[#00C2FF] text-black text-[15px]">
              ⬇ Download CV
            </a>
          </div>
        </div>
      )}
    </>
  );
}