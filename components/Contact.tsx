export default function Contact() {
  return (
    <section id="contact" className="max-w-[1450px] mx-auto px-4 md:px-10 pb-12">
      <div className="bg-gradient-to-r from-[#0096FF] via-blue-600 to-[#003DFF] rounded-[28px] p-8 md:p-12 text-center">
        <h2 className="text-[34px] md:text-[56px] leading-[0.95] font-black">Let&apos;s Build<br />Something Big!</h2>
        <p className="text-white/85 mt-3">Available for Fiverr, Upwork, Freelance Projects & Jobs. Get a reply within 1 hour.</p>
        <div className="flex gap-3 justify-center mt-7 flex-wrap">
          <a href="https://wa.me/923400809764" target="_blank" className="bg-black text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 transition">WhatsApp Me →</a>
        </div>
        <p className="text-xs mt-8 opacity-70">© 2026 Mubarak Ali</p>
      </div>
    </section>
  );
}