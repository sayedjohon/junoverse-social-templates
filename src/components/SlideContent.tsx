
import { SlideLayout } from './SlideLayout';

interface SlideContentProps {
  stepNumber: number;
  title: string;
  prompt: string;
  totalSteps?: number;
}

export const SlideContent: React.FC<SlideContentProps> = ({
  stepNumber,
  title,
  prompt,
  totalSteps = 5
}) => {
  return (
    <SlideLayout currentStep={stepNumber} totalSteps={totalSteps}>
      <div className="relative z-20 flex flex-col h-full pt-16 px-8">
        {/* Header section with large number and title */}
        <div className="flex flex-col gap-6 mb-20 border-l-8 border-primary pl-10">
          <span className="text-primary font-black text-[120px] leading-none opacity-90 drop-shadow-md">
            {stepNumber.toString().padStart(2, '0')}
          </span>
          <h2 className="text-white text-6xl font-bold uppercase tracking-wide leading-tight max-w-[800px]">
            {title}
          </h2>
        </div>

        {/* Prompt Card Section */}
        <div className="flex-1 w-full max-w-[900px]">
          <div className="relative p-14 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/20 shadow-2xl backdrop-blur-sm">
            {/* Decorative Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl -translate-x-1 -translate-y-1" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl translate-x-1 -translate-y-1" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl -translate-x-1 translate-y-1" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl translate-x-1 translate-y-1" />

            <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/40">
                <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-primary">
                  <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c1.66 0 3.223.518 4.5 1.407A.75.75 0 0024 19.5V5.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z" />
                </svg>
              </div>
              <span className="text-primary font-bold tracking-widest text-xl uppercase">The Prompt</span>
            </div>

            <div className="relative">
              <span className="absolute -left-6 -top-6 text-6xl text-white/10 font-serif">"</span>
              <p className="text-4xl text-white/90 leading-relaxed font-medium z-10 relative">
                {prompt}
              </p>
              <span className="absolute -right-6 -bottom-10 text-6xl text-white/10 font-serif">"</span>
            </div>
          </div>
        </div>
      </div>
    </SlideLayout>
  );
};
