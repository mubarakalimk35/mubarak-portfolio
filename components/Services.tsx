export default function Services() {
  return (
    <section id="services" className="scroll-mt-6">
      <div className="flex items-center gap-3"><span className="w-10 h-[5px] bg-[#0096FF] rounded-full" /><h2 className="text-[28px] md:text-[38px] font-black">My <span className="text-[#0096FF]">Services</span></h2></div>
      <div className="grid md:grid-cols-3 gap-4 mt-6">
        {[
          { t: "Next.js Website", d: "Fast, SEO Friendly, Modern Website", e: "⚡" },
          { t: "Framer Website", d: "Premium Animation + Landing Page", e: "✦" },
          { t: "Management System", d: "College / Shop Complete Dashboard", e: "💼" },
          { t: "Mobile App Development", d: "Fast & Smooth Android + iOS App With Flutter", e: "📱" },
          { t: "E-commerce Store", d: "Online Shop, Payment, Cart & Order System", e: "🛒" },
          { t: "UI / UX + Graphic Design", d: "Logo, Poster, Website Design & Branding", e: "🎨" },
        ].map(p => (
          <div key={p.t} className="bg-[#04102A] border border-white/10 rounded-[24px] p-5 hover:border-[#0096FF] transition">
            <div className="text-[40px]">{p.e}</div><h3 className="font-bold mt-3">{p.t}</h3><p className="text-sm text-zinc-400 mt-1">{p.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}