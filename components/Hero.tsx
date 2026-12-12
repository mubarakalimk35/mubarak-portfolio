"use client";
import { useEffect, useRef } from "react";

const ROLES = [
  "Full Stack Developer",
  "Mobile App Developer",
  "Software Developer",
  "Graphic Designer",
];

export default function Hero() {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let role = 0;
    let char = ROLES[0].length;
    let deleting = false;
    let wait = 0;

    if (textRef.current) textRef.current.textContent = ROLES[0];

    const id = setInterval(() => {
      const current = ROLES[role];

      if (!deleting && char === current.length) {
        wait++;
        if (wait < 18) return;
        wait = 0;
        deleting = true;
        return;
      }
      if (deleting && char === 0) {
        deleting = false;
        role = (role + 1) % ROLES.length;
        return;
      }

      char = char + (deleting ? -1 : 1);
      if (textRef.current) {
        textRef.current.textContent = ROLES[role].slice(0, char);
      }
    }, 100);

    return () => clearInterval(id);
  }, []);

  return (
    <section id="home" className="scroll-mt-6">
      <div className="relative rounded-[28px] overflow-hidden border border-white/10 min-h-[640px] md:min-h-[700px] flex items-end md:items-center bg-[#020A1A]">

        <img
          src="/me.png"
          alt="Mubarak Ali"
          className="absolute inset-0 w-full h-full object-cover object-[74%_8%] md:object-[center_8%] brightness-[1.05] contrast-[1.05] scale-[1.0]"
        />

        {/* LEFT SIDE ZYADA BLUR - Ye naya lagaya hai */}
        <div className="absolute inset-y-0 left-0 w-[75%] md:w-[55%] backdrop-blur-[7px] [mask-image:linear-gradient(to_right,black_0%,black_55%,transparent_100%)] pointer-events-none" />
        <div className="absolute inset-y-0 left-0 w-[75%] md:w-[55%] bg-gradient-to-r from-[#020A1A]/95 via-[#020A1A]/70 to-transparent pointer-events-none" />

        <div className="absolute inset-0 md:hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-[#020A1A]/85 via-[#020A1A]/60 to-transparent" />
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[180px] bg-gradient-to-t from-[#020A1A]/90 via-[#020A1A]/30 to-transparent pointer-events-none" />

        <div className="relative z-10 p-5 md:p-8 max-w-[640px] w-full overflow-visible translate-y-[24px] md:translate-y-0">
          
          <span className="inline-flex items-center gap-2 bg-black/50 backdrop-blur border border-white/15 px-3 py-1.5 rounded-full text-[12px] font-semibold">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" /> Available for Work
          </span>

          <p className="text-[13px] text-zinc-200 mt-3 [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">Hey There, I&apos;m</p>
          <h1 className="text-[48px] md:text-[64px] font-black leading-[0.95] mt-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
            Mubarak<br />Ali
          </h1>

          <p className="text-[19px] md:text-[22px] font-bold text-white mt-2 min-h-[62px] leading-snug w-full max-w-[540px] [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
            - I&apos;m{" "}
            <span ref={textRef} className="text-[#00C2FF]">Full Stack Developer</span>
            <span className="inline-block w-[2px] h-[20px] bg-[#00C2FF] ml-1 animate-pulse align-middle"></span>
          </p>

          <p className="text-[15px] md:text-[16px] text-zinc-100 leading-snug mt-1 max-w-[280px] md:max-w-[540px] [text-shadow:0_2px_8px_rgba(0,0,0,0.9)]">
            I Build Websites &amp; Mobile Apps That Help Businesses Go Digital. I Build Smart Software That Solves Real Business Problems — Clean, Fast &amp; User-First Solutions.
          </p>

          <div className="flex gap-2.5 mt-4 flex-wrap">
            <a href="https://wa.me/923400809764?text=Hi%20Mr.%20Mubarak%20Ali%2C%20I%20want%20to%20hire%20you%20for%20a%20project" target="_blank" rel="noopener noreferrer" className="bg-[#00C2FF] text-black font-bold text-[13px] px-5 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition">
              Hire Me Now <span className="w-6 h-6 bg-black text-white rounded-full flex items-center justify-center text-[12px]">↗</span>
            </a>
            <a href="#works" className="border border-white/40 bg-black/40 backdrop-blur px-5 py-3 rounded-full font-bold text-[13px] flex items-center gap-2 hover:bg-white hover:text-black transition">
              View My Projects →
            </a>
          </div>

          <div className="flex items-center gap-4 mt-5 flex-wrap opacity-90 border-t border-white/10 pt-5">
            <span className="text-[13px] text-zinc-300 whitespace-nowrap">Seen Across :</span>
            <span className="font-black text-[16px]">✦ Fiverr</span>
            <span className="font-bold text-[16px]">✦ Freelancer</span>
            <span className="font-bold text-[16px]">✦ Framer</span>
            <span className="font-bold text-[16px]">✦ Upwork</span>
            <span className="font-black italic text-[16px]">✦ Webflow</span>
          </div>

          <div className="flex gap-2 mt-3 flex-wrap md:flex-nowrap md:w-max md:max-w-none md:overflow-visible">
            {[
              "Next.js", "React", "TypeScript", "Tailwind",
              "MySQL", "Flutter", "JavaScript"
            ].map(s => (
              <div key={s} className="bg-black/50 backdrop-blur border border-white/10 rounded-full px-4 py-2 shrink-0">
                <p className="font-bold text-[13px] leading-tight whitespace-nowrap">{s}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}