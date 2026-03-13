import React from 'react';
import { Share, MessageCircle, Bookmark, Heart, Download } from 'lucide-react';

const SlideCTA = () => {
  return (
    <div className="w-full aspect-[1080/1350] @container bg-dark-bg relative overflow-hidden flex flex-col items-center justify-center p-6 shadow-2xl mx-auto border border-neutral-800">

      {/* Background Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] opacity-70"></div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}>
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center flex-1 justify-center space-y-8">

        {/* Headline */}
        <div className="text-center space-y-4">
          <h2 className="text-4xl font-black text-white tracking-tight leading-tight uppercase">
            Get the <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/50">
              Full Guide
            </span>
          </h2>
          <p className="text-neutral-400 text-base font-medium max-w-[280px] mx-auto">
            Ready to upgrade your AI skills? Comment below to receive the link.
          </p>
        </div>

        {/* Big CTA Button */}
        <div className="relative group cursor-pointer w-full max-w-[280px]">
          {/* Button glow effect */}
          <div className="absolute -inset-1 bg-white rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>

          <div className="relative flex items-center justify-center bg-white px-8 py-6 rounded-2xl ring-1 ring-white/50 transition-transform transform group-hover:-translate-y-1">
            <span className="text-dark-bg text-3xl font-black tracking-widest uppercase">
              "READY"
            </span>
            <MessageCircle className="absolute right-6 text-dark-bg/30 w-8 h-8 group-hover:text-dark-bg transition-colors" />
          </div>
        </div>

        {/* Social Actions row */}
        <div className="flex items-center justify-center gap-4 mt-6 p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 w-full max-w-[280px]">
          <button className="text-white hover:text-white/80 transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <Heart size={20} />
          </button>
          <button className="text-white hover:text-white/80 transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <MessageCircle size={20} />
          </button>
          <button className="text-white hover:text-white/80 transition-colors p-1.5 hover:bg-white/10 rounded-full">
            <Share size={20} />
          </button>
          <button className="text-white hover:text-white/80 transition-colors p-1.5 hover:bg-white/10 rounded-full ml-auto">
            <Bookmark size={20} />
          </button>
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
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-6 h-1 bg-white rounded-full"></div>
        </div>
      </div>

    </div>
  );
};

export default SlideCTA;