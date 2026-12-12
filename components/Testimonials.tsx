"use client";
import Script from "next/script";

export default function Testimonials() {
  return (
    <section id="testimonials" className="max-w-[1450px] mx-auto px-4 md:px-10 pb-12">
      <div className="flex items-center gap-3">
        <span className="w-10 h-[5px] bg-[#0096FF] rounded-full" />
        <h2 className="text-[28px] md:text-[38px] font-black">Client <span className="text-[#0096FF]">Reviews</span></h2>
      </div>
      <p className="text-zinc-400 text-sm md:text-base mt-2">Verified reviews from Google</p>

      {/* Live Google Reviews - Elfsight */}
      <div className="mt-6 bg-white rounded-[22px] p-2 md:p-4">
        <div className="elfsight-app-a7cf0e3b-863c-462c-946d-5fef10d2afa0" data-elfsight-app-lazy></div>
      </div>

      <Script src="https://elfsightcdn.com/platform.js" strategy="lazyOnload" />
    </section>
  );
}