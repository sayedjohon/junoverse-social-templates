
import { useState } from 'react';
import { SlideLayout } from './SlideLayout';

interface SlideCTAProps {
  keyword: string;
  offer: string;
  totalSteps?: number;
}

export const SlideCTA: React.FC<SlideCTAProps> = ({
  keyword,
  offer,
  totalSteps = 5
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(keyword);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCopy();
    }
  };

  return (
    <SlideLayout currentStep={totalSteps} totalSteps={totalSteps} hideFooter>
      <div className="relative z-20 flex flex-col items-center justify-center h-full px-8 text-center -mt-10">

        {/* Glow behind the main CTA */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl aspect-square bg-primary/20 blur-[150px] rounded-full z-0 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center gap-12 max-w-[850px]">
          {/* Top badge */}
          <div className="bg-primary/10 border border-primary/40 px-8 py-3 rounded-full flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-primary font-bold tracking-[0.2em] uppercase text-xl">Free Resource</span>
          </div>

          <h2 className="text-6xl font-bold leading-tight text-white mb-4">
            Want the complete <br/>
            <span className="text-primary font-black text-7xl">{offer}</span>?
          </h2>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent my-4" />

          <p className="text-4xl text-white/80 font-medium mb-4">
            Comment the word
          </p>

          {/* Keyword Box */}
          <div
            className="relative group cursor-pointer transform hover:scale-105 transition-transform duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white rounded-3xl"
            role="button"
            tabIndex={0}
            onClick={handleCopy}
            onKeyDown={handleKeyDown}
            aria-label={`Copy keyword ${keyword}`}
          >
            <div className="absolute inset-0 bg-primary opacity-50 blur-xl group-hover:opacity-75 transition-opacity duration-300" />
            <div className="relative bg-white text-darker font-black text-8xl uppercase tracking-wider px-16 py-8 rounded-3xl border-4 border-primary shadow-2xl flex items-center justify-center min-w-[400px]">
              {copied ? (
                <span className="text-primary text-6xl">Copied!</span>
              ) : (
                `"${keyword}"`
              )}
            </div>
          </div>

          <p className="text-3xl text-white/60 font-medium mt-10">
            and I'll DM it to you instantly 🚀
          </p>
        </div>

      </div>

      {/* Simplified footer for CTA slide */}
      <div className="absolute bottom-16 left-0 right-0 z-10 flex justify-center items-center gap-4">
        <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center border border-primary/50">
           <span className="text-primary font-bold text-3xl">J</span>
        </div>
        <span className="text-white font-bold text-3xl tracking-wide">@JunoverseAI</span>
      </div>
    </SlideLayout>
  );
};
