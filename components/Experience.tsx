export default function Experience() {
  return (
    <section id="experience" className="max-w-[1450px] mx-auto px-4 md:px-10 pb-12">
      <div className="bg-[#04102A] border border-white/10 rounded-[24px] p-8">
        <h3 className="text-2xl font-black">Experience</h3>
        <div className="mt-6 space-y-5">
          {[
            { d: "2025 - Now", t: "Full Stack Developer • Freelance", desc: "Working with clients on Fiverr & Upwork" },
            { d: "2024 - Now", t: "Started Coding", desc: "Started with Python, built first project for college" },
          ].map(e => (
            <div key={e.t} className="border-l-2 border-[#0096FF] pl-5"><p className="text-[13px] text-[#0096FF] font-bold">{e.d}</p><p className="font-bold text-[17px] mt-1">{e.t}</p><p className="text-[14px] text-zinc-400 mt-1">{e.desc}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}