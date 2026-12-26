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

      <div className="mt-6 bg-white rounded-[22px] p-2 md:p-4 min-h-[300px]">
        <div data-reviewgrid="727a341a-83f5-4f31-b251-fc8cf583c1bb"></div>
      </div>

      <Script src="https://reviewswidget.app/embed.js" strategy="afterInteractive" />
    </section>
  );
}