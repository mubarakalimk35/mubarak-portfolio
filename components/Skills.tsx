export default function Skills() {
  return (
    <section id="skills" className="max-w-[1450px] mx-auto px-4 md:px-10 pb-12">
      <div className="flex items-center gap-3">
        <span className="w-10 h-[5px] bg-[#0096FF] rounded-full" />
        <h2 className="text-[28px] md:text-[38px] font-black">
          My <span className="text-[#0096FF]">Skills</span>
        </h2>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
        {[
          { n: "Next.js", p: "90%" },
          { n: "Tailwind CSS", p: "95%" },
          { n: "MySQL", p: "85%" },
          { n: "Flutter", p: "86%" },
          { n: "Python", p: "90%" },
          { n: "Supabase", p: "84%" },
          { n: "HTML", p: "92%" },
          { n: "Graphic Design", p: "85%" },
        ].map((s) => (
          <div
            key={s.n}
            className="bg-[#04102A] border border-white/10 rounded-[22px] p-5 hover:border-[#0096FF] transition"
          >
            <div className="flex justify-between">
              <span className="w-10 h-10 bg-[#0096FF] rounded-full flex items-center justify-center font-black">
                {s.n[0]}
              </span>
              <span className="text-[#0096FF] font-black">{s.p}</span>
            </div>

            <h3 className="font-bold mt-4">{s.n}</h3>

            <div className="h-2 bg-white/10 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-[#0096FF] rounded-full"
                style={{ width: s.p }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}