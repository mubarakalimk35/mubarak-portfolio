"use client";
import { useState, useEffect, useRef } from "react";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState<"urdu" | "eng">("urdu");
  const chatEndRef = useRef<HTMLDivElement>(null);
  const chatBoxRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState([
    { from: "bot", urdu: "Assalam-o-Alaikum! 👋 Main Mubarak Ali ka Assistant hu. Neeche se koi sawal choose karein ya apna sawal likhein.", eng: "Hello! 👋 I am Mubarak Ali's Assistant. Choose a question below or type your question." }
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  // BAHAR CLICK KARNE PE BAND HOGA
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (open && wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  const quickQuestions = [
    { urdu: "Payment kaise hogi?", eng: "How is payment?", ansUrdu: "Payment Pay After Work hai. Kaam pasand aane ke baad JazzCash, EasyPaisa ya Bank se pay kar sakte ho.", ansEng: "Payment is Pay After Work. After you like the work, you can pay via JazzCash, EasyPaisa or Bank Transfer." },
    { urdu: "Website kitne din me?", eng: "Website in how many days?", ansUrdu: "Landing Page 2 din, Full Website 7 din, aur College / Management System 14 din me ban jata hai.", ansEng: "Landing Page in 2 days, Full Website in 7 days, and College / Management System in 14 days." },
    { urdu: "Price kya hai?", eng: "What is price?", ansUrdu: "Landing Page $40, Full Website $120, Management System $180, College System $300. Sab Pay After Work hai.", ansEng: "Landing Page $40, Full Website $120, Management System $180, College System $300. All Pay After Work." },
    { urdu: "Kya services hain?", eng: "What services?", ansUrdu: "Website, Landing Page, Shop Management System, College System, Dashboard, Portfolio aur Business Website - sab banata hu.", ansEng: "Website, Landing Page, Shop Management System, College System, Dashboard, Portfolio and Business Website - I make all." },
    { urdu: "Design pasand na aaya to?", eng: "If I don't like design?", ansUrdu: "Koi tension nahi! Har package me Free Revisions hain. Jab tak aap khush nahi honge, change kar dunga.", ansEng: "No tension! Every package has Free Revisions. I will change it until you are happy." },
    { urdu: "Support milegi?", eng: "Will I get support?", ansUrdu: "Han, 1 se 3 mahine tak Free Support hai. Koi bhi masla ho to WhatsApp pe message kar dein.", ansEng: "Yes, 1 to 3 months Free Support is included. Message on WhatsApp for any issue." },
    { urdu: "WhatsApp number?", eng: "WhatsApp number?", ansUrdu: "WhatsApp: 0340-0809764. Mazeed detail ke liye WhatsApp pe baat kar lein.", ansEng: "WhatsApp: 0340-0809764. For more details, chat on WhatsApp." },
    { urdu: "Mazeed detail chahiye?", eng: "Need more details?", ansUrdu: "Mazeed detail ke liye WhatsApp pe baat kar lein: 0340-0809764. Wahan apna project detail bhej dein, full plan bata dunga.", ansEng: "For more details, chat on WhatsApp: 0340-0809764. Send your project details there, I will share full plan." },
    { urdu: "Ap online ho?", eng: "Are you online?", ansUrdu: "Han main online hu! 😊 Batao kis project ke bare me baat karni hai?", ansEng: "Yes I am online! 😊 Tell me which project do you want to discuss?" },
  ];

  const getReplyBoth = (msg: string) => {
    const m = msg.toLowerCase().trim();
    const find = (urdu: string, eng: string) => ({ urdu, eng });
    if (m.includes("salam") || m.includes("aoa") || m.includes("assalam") || m.includes("hello") || m.includes("hi") || m.includes("hey") || m.includes("adab"))
      return find("Walaikum Salam! 😊 Kaise hain aap? Batao, kis cheez me madad karun? Website banwani hai ya Management System?", "Hello! 😊 How are you? Tell me, how can I help? Do you want a Website or Management System?");
    if (m.includes("kya haal") || m.includes("kesy ho") || m.includes("kese ho") || m.includes("kaise ho") || m.includes("how are you") || m.includes("how r u") || m.includes("kia hal"))
      return find("Alhamdulillah main bilkul theek hu! 😊 Aap sunao, kaise hain? Koi project banwana hai?", "Alhamdulillah I am fine! 😊 How about you? Do you want to make any project?");
    if (m.includes("online") || m.includes("available"))
      return find("Han main online hu! ✅ Abhi baat kar sakte ho. Batao kya banwana hai?", "Yes I am online! ✅ You can talk right now. Tell me what do you want to make?");
    if (m.includes("kaun") || m.includes("kon ho") || m.includes("who are") || m.includes("tumhara naam") || m.includes("apka naam") || m.includes("your name"))
      return find("Main Mubarak Ali ka Assistant hu. Mubarak Ali ek Web Developer hain - Website, College System aur Management System banate hain.", "I am Mubarak Ali's Assistant. Mubarak Ali is a Web Developer - He makes Websites, College Systems and Management Systems.");
    if (m.includes("kya karte") || m.includes("kaam kya") || m.includes("what do you do"))
      return find("Mubarak Ali Website, Landing Page, Shop Management System, College System aur Dashboard banate hain. Next.js, React aur Tailwind me expert hain.", "Mubarak Ali makes Website, Landing Page, Shop Management System, College System and Dashboard. Expert in Next.js, React and Tailwind.");
    if (m.includes("service") || m.includes("kya banate"))
      return find("Services: 1) Landing Page $40 2) Full Website $120 3) Management System $180 4) College System $300. Sab Pay After Work hai.", "Services: 1) Landing Page $40 2) Full Website $120 3) Management System $180 4) College System $300. All Pay After Work.");
    if (m.includes("payment") || m.includes("paisa") || m.includes("paisay") || m.includes("pay") || m.includes("advance") || m.includes("jazzcash") || m.includes("easypaisa"))
      return find("Payment Pay After Work hai. Advance nahi chahiye. Kaam pasand aane ke baad JazzCash, EasyPaisa ya Bank se pay kar sakte ho.", "Payment is Pay After Work. No advance needed. After you like the work, you can pay via JazzCash, EasyPaisa or Bank.");
    if (m.includes("price") || m.includes("rate") || m.includes("charges") || m.includes("cost") || m.includes("kitne ka"))
      return find("Landing Page $40, Full Website $120, Management System $180, College System $300. Price final hai, koi hidden charges nahi.", "Landing Page $40, Full Website $120, Management System $180, College System $300. Final price, no hidden charges.");
    if (m.includes("time") || m.includes("din") || m.includes("kab") || m.includes("kitna time") || m.includes("delivery"))
      return find("Landing Page 2 din, Full Website 7 din, Management System 14 din me. Time pe kaam complete hota hai.", "Landing Page in 2 days, Full Website in 7 days, Management System in 14 days. Work is always on time.");
    if (m.includes("website") || m.includes("web") || m.includes("software") || m.includes("app") || m.includes("system") || m.includes("dashboard"))
      return find("Han Website, Software, College System, Shop System sab ban jayega. Batao, aapko kis type ka chahiye? Detail WhatsApp pe bhej dein.", "Yes Website, Software, College System, Shop System - all can be made. Tell me, which type do you need? Send details on WhatsApp.");
    if (m.includes("kahan") || m.includes("location") || m.includes("where") || m.includes("city") || m.includes("karachi") || m.includes("pakistan"))
      return find("Sara kaam Online hota hai. Aap kahi se bhi hon, WhatsApp pe baat kar ke apna project banwa sakte ho. Sab kuch online hi ho jata hai.", "All work is done Online. Wherever you are, you can discuss your project on WhatsApp and get it made. Everything is done online.");
    if (m.includes("experience") || m.includes("kitne saal") || m.includes("kab se"))
      return find("Mubarak Ali ko kaafi experience hai. Musa College jaisa real live project bhi banaya hua hai. Portfolio me My Projects wala section dekh lein.", "Mubarak Ali has good experience. He has made real live projects like Musa College System. Check My Projects section in portfolio.");
    if (m.includes("mazeed") || m.includes("detail") || m.includes("more"))
      return find("Mazeed detail ke liye WhatsApp pe baat kar lein: 0340-0809764. Wahan apna project detail bhej dein, full plan bata dunga.", "For more details, chat on WhatsApp: 0340-0809764. Send your project details there, I will share full plan.");
    if (m.includes("shukriya") || m.includes("thanks") || m.includes("thank") || m.includes("great") || m.includes("acha"))
      return find("Koi baat nahi! 😊 Khushi hui baat karke. Agar project banwana ho to WhatsApp pe message kar dein.", "You are welcome! 😊 Happy to talk. If you want to make a project, message on WhatsApp.");
    if (m.includes("bye") || m.includes("allah hafiz") || m.includes("khuda hafiz") || m.includes("phir"))
      return find("Allah Hafiz! 👋 Jab bhi website banwani ho, yaad rakhiyega. WhatsApp pe milte hain.", "Allah Hafiz! 👋 Whenever you need a website, remember me. See you on WhatsApp.");
    if (m.includes("contact") || m.includes("number") || m.includes("whatsapp") || m.includes("call"))
      return find("WhatsApp: 0340-0809764. Mazeed detail ke liye WhatsApp pe baat kar lein. Abhi online hu.", "WhatsApp: 0340-0809764. For more details, chat on WhatsApp. I am online now.");
    return find("Acha sawal hai! 🤔 Mazeed detail ke liye WhatsApp pe baat kar lein: 0340-0809764", "Good question! 🤔 For more details, chat on WhatsApp: 0340-0809764");
  };

  const handleQuickClick = (q: any) => {
    setMessages(prev => [...prev, { from: "user", urdu: q.urdu, eng: q.eng }]);
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", urdu: q.ansUrdu, eng: q.ansEng }]);
    }, 400);
  };

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { from: "user", urdu: userMsg, eng: userMsg }]);
    setInput("");
    const reply = getReplyBoth(userMsg);
    setTimeout(() => {
      setMessages(prev => [...prev, { from: "bot", urdu: reply.urdu, eng: reply.eng }]);
    }, 600);
  };

  return (
    <div ref={wrapperRef}>
      {/* WHATSAPP BUTTON - Chatbot ke upar, sirf jab chatbot band ho tab dikhega */}
      {!open && (
        <a
          href="https://wa.me/923400809764?text=Hi%20Mubarak!%20I%20want%20to%20hire%20you"
          target="_blank"
          className="fixed bottom-[95px] right-5 z-[60] w-[55px] h-[55px] bg-[#25D366] rounded-full flex items-center justify-center text-[28px] shadow-lg hover:scale-110 transition"
        >
          <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="w-[32px] h-[32px]" />
        </a>
      )}

      <button onClick={() => setOpen(!open)} className="fixed bottom-5 right-5 z-[60] w-[60px] h-[60px] bg-[#0096FF] rounded-full text-[26px] shadow-[0_0_25px_rgba(0,150,255,0.6)] hover:scale-110 transition">
        {open ? "✕" : "💬"}
      </button>

      {open && (
        <div className="fixed bottom-[90px] right-5 z-[60] w-[340px] max-w-[calc(100vw-40px)] bg-[#04102A] border border-white/15 rounded-[20px] overflow-hidden shadow-2xl flex flex-col">
          <div className="bg-[#0096FF] p-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-[20px]">🤖</div>
              <div>
                <p className="font-bold text-[14px] leading-tight">Mubarak Ali - Assistant</p>
                <p className="text-[11px] text-white/80">● Online - Replies instantly</p>
              </div>
            </div>
            <div className="flex bg-black/20 rounded-full p-1">
              <button onClick={() => setLang("urdu")} className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${lang === "urdu" ? "bg-white text-black" : "text-white"}`}>Urdu</button>
              <button onClick={() => setLang("eng")} className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${lang === "eng" ? "bg-white text-black" : "text-white"}`}>Eng</button>
            </div>
          </div>

          <div ref={chatBoxRef} className="h-[240px] overflow-y-auto p-3 space-y-2">
            {messages.map((msg, i) => (
              <div key={i} className={`max-w-[88%] px-3 py-2 rounded-[14px] text-[13px] leading-relaxed ${msg.from === "bot" ? "bg-white/10 text-white" : "bg-[#0096FF] text-white ml-auto"}`}>
                {lang === "urdu" ? msg.urdu : msg.eng}
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="px-3 pb-2">
            <p className="text-[11px] text-zinc-400 mb-1.5">{lang === "urdu" ? "👇 Neeche se sawal chunein:" : "👇 Choose a question:"}</p>
            <div className="flex gap-1.5 overflow-x-auto pb-1 whitespace-nowrap">
              {quickQuestions.map((q, i) => (
                <button key={i} onClick={() => handleQuickClick(q)} className="shrink-0 bg-white/10 border border-white/15 hover:bg-[#0096FF] hover:border-[#0096FF] text-[12px] px-3 py-1.5 rounded-full transition">
                  {lang === "urdu" ? q.urdu : q.eng}
                </button>
              ))}
            </div>
          </div>

          <div className="p-2 flex gap-2 border-t border-white/10">
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder={lang === "urdu" ? "Apna sawal likhein..." : "Type your question..."} className="flex-1 bg-white/10 rounded-full px-3 py-2 text-[13px] outline-none" />
            <button onClick={send} className="bg-[#0096FF] w-9 h-9 rounded-full shrink-0">➤</button>
          </div>
        </div>
      )}
    </div>
  );
}