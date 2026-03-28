import React from 'react';
import { ArrowRight } from 'lucide-react';

const SlideHook = () => {
  return (
    <div className="w-full aspect-square @container bg-dark-bg relative overflow-hidden flex flex-col justify-end p-[5cqw] shadow-2xl mx-auto border border-neutral-800">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0 bg-neutral-900">
        <div className="w-full h-full flex items-center justify-center opacity-40">
           <span className="text-neutral-600 font-medium tracking-widest uppercase text-[3cqw]">Image Background Placeholder</span>
        </div>
        {/* Subtle noise/texture overlay could go here */}
      </div>

      {/* Gradient Overlay for text readability - Bottom heavy */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/90 to-transparent z-10 h-[70%] mt-auto pointer-events-none"></div>

      {/* Content */}
      <div className="relative z-20 w-full mb-[5cqw] flex flex-col items-center text-center">
        {/* Center Profile Pic Placeholder */}
        <div className="w-[20cqw] h-[20cqw] bg-neutral-800 rounded-full border-[0.8cqw] border-dark-bg mb-[4cqw] flex items-center justify-center overflow-hidden shadow-2xl z-30 relative shadow-black/50">
           <span className="text-white/30 text-[2.5cqw] font-bold uppercase tracking-widest text-center px-[1cqw]">Profile<br/>Pic</span>
        </div>

        <div className="w-full max-w-[80cqw]">
          <h1 className="text-[13cqw] font-archivo-black text-white leading-[0.95] tracking-tighter mb-[3cqw] uppercase drop-shadow-lg">
            The <span className="text-jv-red">Future</span> of <br/>
            Generative <span className="text-jv-red">AI</span>
          </h1>

          <p className="text-neutral-300 text-[4.5cqw] mb-[4cqw] leading-snug font-medium max-w-[70cqw] mx-auto">
            Discover the tools reshaping creativity in 2024.
          </p>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="relative z-20 flex justify-between items-center w-full mt-auto pt-[3cqw]">
        <div className="flex items-center gap-[2cqw]">
          <div className="w-[7cqw] h-[7cqw] bg-neutral-800 rounded-full flex items-center justify-center border border-white/20 overflow-hidden">
             {/* Small profile pic in footer */}
             <div className="w-full h-full bg-white/10"></div>
          </div>
          <span className="text-white font-bold text-[3.5cqw] tracking-wide uppercase">@JunoverseAI</span>
        </div>

        {/* Progress Indicators */}
        <div className="flex text-white font-archivo-black text-[5cqw] tracking-tighter opacity-80 select-none">
          &gt;&gt;&gt;
        </div>
      </div>
    </div>
  );
};

export default SlideHook;
