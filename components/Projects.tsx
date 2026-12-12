export default function Projects() {
  return (
    <section id="projects" className="max-w-[1450px] mx-auto px-4 md:px-10 pb-12">
      <div className="flex items-center gap-3"><span className="w-10 h-[5px] bg-[#0096FF] rounded-full" /><h2 className="text-[28px] md:text-[38px] font-black">My <span className="text-[#0096FF]">Projects</span></h2></div>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {[
          { t: "Musa College System", d: "Admission + Dashboard + Offline - Live Project", e: "🎓", c: "from-blue-600 to-cyan-500", link: "https://musa-college.vercel.app/" },
          { t: "E-Commerce Store", d: "Cart + Payment + Admin Dashboard", e: "🛒", c: "from-purple-600 to-blue-500", link: "#" },
          { t: "Food Restaurant", d: "Menu + Order + Delivery System", e: "🍔", c: "from-orange-500 to-red-500", link: "#" },
          { t: "Mobile App", d: "Flutter Android + iOS App - Fast & Smooth", e: "📱", c: "from-green-500 to-teal-500", link: "#" },
          { t: "Framer Landing Page", d: "Premium Animation + Modern Landing Page", e: "✦", c: "from-pink-500 to-purple-500", link: "#" },
          { t: "Portfolio Website", d: "Personal Portfolio + Modern Design", e: "👨‍💻", c: "from-indigo-500 to-blue-500", link: "#" },
        ].map(p => (
          <a key={p.t} href={p.link} target={p.link === "#" ? "_self" : "_blank"} className="bg-[#04102A] border border-white/10 rounded-[24px] p-5 hover:border-[#0096FF] hover:-translate-y-1 transition block">
            <div className={`h-[160px] bg-gradient-to-br ${p.c} rounded-[18px] flex items-center justify-center text-[70px]`}>{p.e}</div>
            <h3 className="font-bold mt-4">{p.t}</h3><p className="text-sm text-zinc-400 mt-1">{p.d}</p>
            <p className="text-[#0096FF] font-bold text-sm mt-3">View Project ↗</p>
            {p.link !== "#" && <p className="text-[11px] text-green-400 font-bold mt-1">● LIVE - Click to Open</p>}
          </a>
        ))}
      </div>
    </section>
  );
}