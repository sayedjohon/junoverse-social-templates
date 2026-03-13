import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const SlideContent = () => {
  return (
    <div className="w-full aspect-square @container bg-dark-bg relative overflow-hidden flex flex-col p-[5cqw] shadow-2xl mx-auto border border-neutral-800">

      {/* Background Elements - Textured/Grainy */}
      <div className="absolute inset-0 z-0 bg-neutral-900 overflow-hidden">
        {/* Simulated grain */}
        <div className="absolute inset-0 opacity-[0.15]"
             style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col p-[2cqw] justify-center">
        {/* Header */}
        <div className="mb-[8cqw]">
          <h2 className="text-[7cqw] font-archivo-black text-jv-red tracking-tighter uppercase leading-none drop-shadow-md">
            2. VIRAL CONTENT BLUEPRINT
          </h2>
        </div>

        {/* Content Box */}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="text-[4cqw] font-archivo-black text-white mb-[4cqw] uppercase tracking-wider drop-shadow-sm opacity-90">
            PROMPT:
          </h3>

          <div className="pl-[5cqw] border-l-[0.8cqw] border-jv-red">
            <p className="text-[8cqw] text-white font-archivo-narrow font-bold leading-[1.15] tracking-tight drop-shadow-md">
              "Create a controversial hook about <span className="text-jv-red underline decoration-[0.4cqw] underline-offset-[0.6cqw]">why 99% of creators fail</span> in their first year. Use short sentences."
            </p>
          </div>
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

export default SlideContent;
