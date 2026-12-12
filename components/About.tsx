export default function About() {
  return (
    <section id="about" className="bg-[#04102A] border border-blue-500/20 rounded-[28px] p-5 md:p-8 grid md:grid-cols-[260px_1fr] lg:grid-cols-[280px_1fr_300px] gap-6 items-center relative overflow-hidden scroll-mt-6">
      
      {/* Left - Pic */}
      <div className="relative">
        <div className="rounded-[20px] overflow-hidden border-2 border-[#0096FF]/40 h-[280px] md:h-[300px]">
          <img src="/profile.jpeg" className="w-full h-full object-cover object-[70%_0%] scale-[1.02]" alt="Mubarak Ali" />
        </div>
        <div className="absolute -bottom-3 left-3 bg-[#0096FF] text-white rounded-[14px] px-3 py-2 shadow-xl">
          <p className="text-[18px] font-black leading-none">2+ Years</p>
          <p className="text-[11px] font-semibold">Experience</p>
        </div>
      </div>

      {/* Middle - Text Only */}
      <div>
        <span className="w-10 h-[5px] bg-[#0096FF] rounded-full block" />
        <h2 className="text-[32px] md:text-[38px] font-black mt-2 leading-[1.05]">About <span className="text-[#0096FF]">Me</span></h2>
        <p className="text-zinc-300 text-[14px] leading-relaxed mt-3">
          Hey! I&apos;m <span className="text-white font-bold">Mubarak Ali</span> - Full Stack Developer. I Build Websites, Offline Software, Android &amp; iPhone Apps, College Management Systems, Hotel Invoice Systems, Portfolios &amp; More.
        </p>
        <p className="text-zinc-400 text-[13px] leading-relaxed mt-3">
          I Build <span className="text-white font-semibold">Smart Software That Solves Real Business Problems.</span> As A Freelancer, I Help Businesses Go Digital With Clean, Fast &amp; User-First Solutions.
        </p>
        <p className="text-zinc-400 text-[13px] leading-relaxed mt-3">
          My job is not just to write code — it&apos;s to solve your business problems. <span className="text-white font-semibold">Musa College System</span> is my live project, still used daily.
        </p>
      </div>

      {/* Right - Stats */}
      <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 lg:border-l lg:border-white/10 lg:pl-6">
        {[
          { v: "2+", l: "Years Experience", icon: "💼" },
          { v: "10+", l: "Projects Done", icon: "⊞" },
          { v: "100%", l: "Dedication", icon: "🏆" },
        ].map(s => (
          <div key={s.l} className="bg-white/[0.03] border border-white/10 rounded-[18px] p-4 text-center hover:border-[#0096FF] transition">
            <div className="text-2xl">{s.icon}</div><p className="text-xl font-black mt-1">{s.v}</p><p className="text-[11px] text-zinc-400 leading-tight">{s.l}</p>
          </div>
        ))}
      </div>

    </section>
  );
}