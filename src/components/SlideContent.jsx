import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const SlideContent = () => {
  return (
    <div className="w-full aspect-[1080/1350] @container bg-dark-bg relative overflow-hidden flex flex-col p-6 shadow-2xl mx-auto border border-neutral-800">

      {/* Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-[120px] translate-y-1/4 -translate-x-1/4"></div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col pb-4">
        {/* Numbered Header */}
        <div className="flex items-start mb-4 mt-2">
          <div className="text-5xl font-black text-white/10 leading-none -ml-2 -mt-4 absolute z-0 select-none">
            01
          </div>
          <div className="relative z-10 pl-5 border-l-4 border-white">
            <h2 className="text-xl font-bold text-white tracking-tight leading-tight">
              Mastering Prompts
            </h2>
            <p className="text-neutral-400 mt-1 text-sm font-medium tracking-wide">
              The anatomy of a perfect query
            </p>
          </div>
        </div>

        {/* Content Box */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-inner relative group hover:border-white/20 transition-colors duration-300">
          <div className="absolute top-4 right-4 text-white/20 group-hover:text-white/40 transition-colors hidden sm:block">
            <CheckCircle2 size={20} />
          </div>

          <h3 className="text-base font-semibold text-white mb-3">
            The Context Method
          </h3>

          <div className="space-y-3 text-sm">
            <p className="text-neutral-300 leading-snug font-medium">
              Start by setting clear <span className="text-white font-bold bg-white/10 px-1 py-0.5 rounded">roles</span>. Context provides the scaffolding for relevant answers.
            </p>

            <div className="bg-dark-bg/80 border border-neutral-800 rounded-lg p-3 font-mono text-xs text-neutral-400">
              <span className="text-white/60 block mb-1">// Example Prompt</span>
              <span className="text-white">"Act as a senior engineer. Review the following code for security vulnerabilities..."</span>
            </div>

            <ul className="space-y-1.5 mt-3 text-xs sm:text-sm">
              {[
                'Define the persona',
                'Specify output format',
                'Provide constraints'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center text-neutral-300">
                  <div className="w-1 h-1 rounded-full bg-white mr-2"></div>
                  {item}
                </li>
              ))}
            </ul>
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
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-6 h-1 bg-white rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
          <div className="w-2 h-1 bg-white/30 rounded-full"></div>
        </div>
      </div>
    </div>
  );
};

export default SlideContent;
