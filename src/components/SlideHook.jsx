import React from 'react';
import { ArrowRight } from 'lucide-react';

const SlideHook = () => {
  return (
    <div className="w-full aspect-[1080/1350] @container bg-dark-bg relative overflow-hidden flex flex-col justify-end p-6 shadow-2xl mx-auto border border-neutral-800">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="w-full h-full bg-neutral-900 flex items-center justify-center opacity-60 mix-blend-overlay">
          <span className="text-neutral-600 font-medium tracking-widest uppercase text-sm">Image Placeholder</span>
        </div>
        {/* Subtle noise/texture overlay could go here */}
      </div>

      {/* Gradient Overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/80 to-transparent z-10"></div>

      {/* Content */}
      <div className="relative z-20 w-full mb-6">
        {/* Glassy Text Card */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl p-5 shadow-xl">
          <div className="inline-block px-2 py-1 bg-white text-dark-bg rounded-full text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-3">
            AI Insights
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-white leading-tight tracking-tight mb-3">
            The Future of <br/>
            <span className="text-white/80">Generative AI</span>
          </h1>

          <p className="text-neutral-400 text-sm mb-4 leading-relaxed">
            Discover the tools reshaping creativity in 2024.
          </p>

          <div className="flex items-center text-white font-semibold text-xs tracking-wide uppercase group">
            <span className="mr-2">Swipe to learn</span>
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="relative z-20 flex justify-between items-center w-full mt-auto border-t border-white/10 pt-4 bg-dark-bg">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
            <span className="text-dark-bg font-bold text-[10px]">JV</span>
          </div>
          <span className="text-white font-semibold text-sm tracking-wide">JunoverseAI</span>
        </div>

        {/* Progress Indicators */}
        <div className="flex gap-1.5">
          <div className="w-6 h-1 bg-white rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default SlideHook;
