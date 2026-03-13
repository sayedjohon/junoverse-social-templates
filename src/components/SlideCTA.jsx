import React from 'react';
import { Share, MessageCircle, Bookmark, Heart, Download } from 'lucide-react';

const SlideCTA = () => {
  return (
    <div className="w-full aspect-square @container bg-dark-bg relative overflow-hidden flex flex-col items-center justify-center p-[5cqw] shadow-2xl mx-auto border border-neutral-800">

      {/* Background Effect */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80cqw] h-[80cqw] bg-white/5 rounded-full blur-[10cqw] opacity-70"></div>

        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}>
        </div>
      </div>

      <div className="relative z-10 w-full flex flex-col items-center flex-1 justify-center space-y-[6cqw] mt-[4cqw]">

        {/* Headline */}
        <div className="text-center space-y-[3cqw]">
          <h2 className="text-[12cqw] font-archivo-black text-white tracking-tighter leading-none uppercase drop-shadow-lg">
            Get the <br/>
            <span className="text-jv-red">
              Full Guide
            </span>
          </h2>
          <p className="text-neutral-300 text-[4cqw] font-medium max-w-[70cqw] mx-auto leading-snug">
            Ready to upgrade your AI skills? Comment below to receive the link.
          </p>
        </div>

        {/* Big CTA Button */}
        <div className="relative group cursor-pointer w-full max-w-[70cqw]">
          {/* Button glow effect */}
          <div className="absolute -inset-[0.5cqw] bg-jv-red rounded-[3cqw] blur opacity-40 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>

          <div className="relative flex items-center justify-center bg-white px-[6cqw] py-[4cqw] rounded-[3cqw] transition-transform transform group-hover:-translate-y-1 border-[0.8cqw] border-white">
            <span className="text-dark-bg text-[8cqw] font-archivo-black tracking-tighter uppercase mt-[0.5cqw]">
              "READY"
            </span>
            <MessageCircle className="absolute right-[4cqw] text-dark-bg/30 w-[8cqw] h-[8cqw] group-hover:text-jv-red transition-colors" />
          </div>
        </div>

        {/* Social Actions row */}
        <div className="flex items-center justify-center gap-[3cqw] mt-[4cqw] p-[2.5cqw] bg-white/5 backdrop-blur-md rounded-[3cqw] border border-white/10 w-full max-w-[70cqw]">
          <button className="text-white hover:text-white/80 transition-colors p-[1.5cqw] hover:bg-white/10 rounded-full">
            <Heart className="w-[6cqw] h-[6cqw]" />
          </button>
          <button className="text-white hover:text-white/80 transition-colors p-[1.5cqw] hover:bg-white/10 rounded-full">
            <MessageCircle className="w-[6cqw] h-[6cqw]" />
          </button>
          <button className="text-white hover:text-white/80 transition-colors p-[1.5cqw] hover:bg-white/10 rounded-full">
            <Share className="w-[6cqw] h-[6cqw]" />
          </button>
          <button className="text-white hover:text-white/80 transition-colors p-[1.5cqw] hover:bg-white/10 rounded-full ml-auto">
            <Bookmark className="w-[6cqw] h-[6cqw]" />
          </button>
        </div>

      </div>

      {/* Footer Branding */}
      <div className="relative z-20 flex justify-between items-center w-full mt-auto pt-[3cqw] bg-transparent">
        <div className="flex items-center gap-[2cqw]">
          <div className="w-[7cqw] h-[7cqw] bg-neutral-800 rounded-full flex items-center justify-center border border-white/20 overflow-hidden">
             {/* Small profile pic in footer */}
             <div className="w-full h-full bg-white/10"></div>
          </div>
          <span className="text-white font-bold text-[3.5cqw] tracking-wide uppercase drop-shadow-sm">@JunoverseAI</span>
        </div>

        {/* Progress Indicators */}
        <div className="flex text-white font-archivo-black text-[5cqw] tracking-tighter opacity-80 select-none drop-shadow-sm">
          &gt;&gt;&gt;
        </div>
      </div>

    </div>
  );
};

export default SlideCTA;