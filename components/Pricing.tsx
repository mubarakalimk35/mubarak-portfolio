export default function Pricing() {
  return (
    <section id="pricing" className="max-w-[1450px] mx-auto px-4 md:px-10 pb-12">
      <div className="flex items-center gap-3"><span className="w-10 h-[5px] bg-[#0096FF] rounded-full" /><h2 className="text-[28px] md:text-[38px] font-black">My <span className="text-[#0096FF]">Pricing</span></h2></div>
      <p className="text-zinc-400 text-sm md:text-base mt-2">No Hidden Charges • 100% Quality Work • On-Time Delivery</p>

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4 mt-6">
        {[
          {
            t: "Landing Page", p: "$50", old: "$80", d: "Perfect for small business & personal brand",
            c: "from-blue-600 to-cyan-500", popular: false, badge: "",
            f: ["1 Premium Page Design", "Mobile + Tablet Friendly", "WhatsApp & Call Button", "Contact Form", "2 Days Delivery", "2 Free Revisions"]
          },
          {
            t: "Full Website", p: "$150", old: "$250", d: "Best for business, shop & company",
            c: "from-purple-600 to-blue-500", popular: false, badge: "",
            f: ["5-10 Pages Website", "SEO Friendly + Fast Loading", "Payment / Booking System", "7 Days Delivery", "5 Free Revisions", "1 Month Free Support"]
          },
          {
            t: "Management System", p: "$300", old: "$500", d: "Complete system for shop & office",
            c: "from-orange-500 to-red-500", popular: false, badge: "",
            f: ["Complete Dashboard", "Orders / Stock / Staff", "Print Report / Invoice", "14 Days Delivery", "3 Months Free Support", "Full Training Video"]
          },
          {
            t: "College / School System", p: "$400", old: "$650", d: "Complete system like Musa College",
            c: "from-emerald-500 to-teal-600", popular: true, badge: "🔥 BEST FOR SCHOOLS",
            f: ["Complete College Website", "Admin Panel + Dashboard", "Online Admission Form", "Supabase Database", "Download Section", "3 Months Free Support"]
          },
        ].map((item) => (
          <div key={item.t} className={`relative bg-[#04102A] border rounded-[22px] p-5 hover:-translate-y-1 transition ${item.popular ? "border-[#0096FF] border-2 shadow-[0_0_30px_rgba(0,150,255,0.25)]" : "border-white/10 hover:border-[#0096FF]"}`}>
            
            {item.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0096FF] text-white text-[11px] font-black px-4 py-1 rounded-full whitespace-nowrap z-10">{item.badge}</span>}

            {/* Upar poora naam */}
            <div className={`h-[58px] bg-gradient-to-br ${item.c} rounded-[16px] flex items-center justify-center text-[16px] font-black text-white text-center px-2 leading-tight`}>{item.t}</div>

            <p className="text-[14px] text-zinc-400 mt-3.5 leading-snug">{item.d}</p>

            <div className="flex items-end gap-2 mt-3">
              <p className="text-[34px] font-black text-[#0096FF] leading-none">{item.p}</p>
              <p className="text-[14px] text-zinc-500 line-through mb-0.5">{item.old}</p>
              <p className="text-[11px] bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full font-bold mb-0.5">SAVE 38%</p>
            </div>

            <div className="mt-4 space-y-2">
              {item.f.map((point) => (
                <p key={point} className="text-[14px] flex gap-2 leading-snug"><span className="w-[20px] h-[20px] shrink-0 bg-[#0096FF]/20 text-[#0096FF] rounded-full flex items-center justify-center text-[10px] font-bold">✓</span> {point}</p>
              ))}
            </div>

            <a href={`https://wa.me/923400809764?text=Hi%20Mr.%20Mubarak%20Ali%2C%20I%20want%20to%20order%20your%20${encodeURIComponent(item.t)}%20package`} target="_blank" className={`block text-center font-bold text-[14px] py-3.5 rounded-full mt-5 transition ${item.popular ? "bg-[#0096FF] text-white hover:scale-[1.03]" : "bg-white/10 hover:bg-[#0096FF] hover:text-white"}`}>Order Now →</a>
            <p className="text-center text-[11px] text-zinc-500 mt-2">Pay After Work • Secure Payment</p>
          </div>
        ))}
      </div>

      <div className="bg-[#04102A] border border-white/10 rounded-[22px] p-5 mt-4 flex flex-col md:flex-row items-center justify-between gap-3">
        <div>
          <p className="font-bold text-[16px]">Need Something Custom?</p>
          <p className="text-[14px] text-zinc-400">Mobile App, Framer Website, E-Commerce - Tell me your idea, I will give you best price.</p>
        </div>
        <a href="https://wa.me/923400809764?text=Hi%20Mr.%20Mubarak%20Ali%2C%20I%20have%20a%20custom%20project" target="_blank" className="whitespace-nowrap bg-white text-black font-bold text-[14px] px-6 py-3 rounded-full hover:scale-[1.03] transition">Get Custom Quote →</a>
      </div>
    </section>
  );
}