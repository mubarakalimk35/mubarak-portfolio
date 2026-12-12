"use client";
import { useState } from "react";

export default function Sidebar() {
  const [active, setActive] = useState("Home");
  const [open, setOpen] = useState(false);

  const menu = [
    { name: "Home", icon: "🏠", id: "home" },
    { name: "About Me", icon: "👤", id: "about" },
    { name: "Skills", icon: "⚡", id: "skills" },
    { name: "Services", icon: "💼", id: "services" },
    { name: "My Projects", icon: "📁", id: "projects" },
    { name: "Experience", icon: "💼", id: "experience" },
    { name: "Pricing", icon: "💰", id: "pricing" },
    { name: "Reviews", icon: "⭐", id: "testimonials" },
  ];

  const socials = [
    { label: "f", name: "Facebook", href: "https://facebook.com/", color: "hover:bg-[#1877F2]" },
    { label: "Fi", name: "Fiverr", href: "https://www.fiverr.com/", color: "hover:bg-[#1DBF73]" },
    { label: "Up", name: "Upwork", href: "https://www.upwork.com/", color: "hover:bg-[#14A800]" },
    { label: "X", name: "X", href: "https://x.com/", color: "hover:bg-white hover:text-black" },
    { label: "in", name: "LinkedIn", href: "https://linkedin.com/", color: "hover:bg-[#0A66C2]" },
  ];

  const handleClick = (e: any, item: any) => {
    e.preventDefault();
    setActive(item.name);
    setOpen(false);
    const el = document.getElementById(item.id);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  };

  const SidebarContent = () => (
    <>
      {/* Profile Pic */}
      <div className="flex justify-center pt-0">
        <div className="w-[128px] h-[128px] rounded-full overflow-hidden border-[3px] border-[#00C2FF] shadow-[0_0_25px_rgba(0,194,255,0.35)] p-[3px] bg-[#06122B] shrink-0">
          <img src="/profile.jpeg" alt="Mubarak Ali" className="w-full h-full object-cover object-[center_10%] rounded-full" />
        </div>
      </div>

      {/* MA Logo */}
      <div className="flex justify-center mt-2">
        <img src="/ma-logo.png" alt="Mubarak Ali" className="h-[54px] w-auto object-contain" />
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-1.5 mt-3">
        {socials.map((s) => (
          <a key={s.name} href={s.href} target="_blank" title={s.name} className={`w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[11px] font-bold hover:text-white transition ${s.color}`}>
            {s.label}
          </a>
        ))}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 mt-3 w-full">
        <a href="https://wa.me/923400809764?text=Hi%20Mr.%20Mubarak%20Ali%2C%20I%20want%20to%20hire%20you%20for%20a%20project" target="_blank" className="flex-1 whitespace-nowrap bg-[#00C2FF] text-black text-[11px] font-bold text-center py-2.5 rounded-full hover:scale-[1.03] transition">
          Hire Me Now
        </a>
        <a href="#contact" onClick={(e) => handleClick(e, { name: "Contact Me", id: "contact" })} className="flex-1 whitespace-nowrap border border-white/20 text-[11px] font-bold text-center py-2.5 rounded-full hover:bg-white/10 transition">
          Contact Me
        </a>
      </div>

      {/* Menu */}
      <nav className="flex flex-col gap-1 mt-4 pb-2">
        {menu.map((item) => (
          <a key={item.name} href={`#${item.id}`} onClick={(e) => handleClick(e, item)} className={`flex items-center gap-3 px-4 py-[11px] rounded-[12px] text-[14.5px] font-semibold transition cursor-pointer ${active === item.name ? "bg-white/10 text-white" : "text-zinc-400 hover:text-white hover:bg-white/5"}`}>
            <span className="text-[16px]">{item.icon}</span>
            {item.name}
          </a>
        ))}
      </nav>
    </>
  );

  return (
    <>
      {/* ===== MOBILE TOP BAR - FIXED ===== */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#06122B] border-b border-white/10 px-3 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <img src="/profile.jpeg" alt="Mubarak Ali" className="w-11 h-11 rounded-full object-cover object-[center_10%] border-2 border-[#00C2FF] shrink-0" />
          <img src="/ma-logo.png" alt="Mubarak Ali" className="h-[44px] w-auto object-contain" />
        </div>
        <button onClick={() => setOpen(!open)} className="w-11 h-11 rounded-full bg-[#00C2FF] text-black font-black text-xl flex items-center justify-center shrink-0">
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* ===== MOBILE SIDEBAR - Slide wala ===== */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/70" onClick={() => setOpen(false)}>
          <div className="absolute left-3 top-[72px] bottom-3 w-[280px] bg-[#06122B] border border-white/10 rounded-[24px] p-4 flex flex-col overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* ===== DESKTOP SIDEBAR ===== */}
      <aside className="w-[280px] shrink-0 bg-[#06122B] border border-white/10 rounded-[24px] p-4 flex flex-col fixed left-6 top-6 bottom-6 hidden md:flex z-50">
        <SidebarContent />
      </aside>
    </>
  );
}