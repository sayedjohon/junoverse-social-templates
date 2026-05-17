

interface SlideLayoutProps {
  children: React.ReactNode;
  currentStep?: number;
  totalSteps?: number;
  hideFooter?: boolean;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({
  children,
  currentStep,
  totalSteps = 5,
  hideFooter = false
}) => {
  return (
    <div className="relative w-[1080px] h-[1350px] bg-dark overflow-hidden flex flex-col font-inter">
      {/* Subtle background noise/texture effect */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content area */}
      <div className="relative flex-1 z-10 flex flex-col p-16">
        {children}
      </div>

      {/* Footer area */}
      {!hideFooter && (
        <div className="relative z-10 p-16 pt-0 flex justify-between items-end">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center border border-primary/50">
               {/* Placeholder Logo */}
               <span className="text-primary font-bold text-xl">J</span>
            </div>
            <span className="text-white/80 font-semibold text-2xl tracking-wide">@JunoverseAI</span>
          </div>

          {/* Progress Indicator */}
          {currentStep && (
            <div
              className="flex gap-2 items-center"
              role="progressbar"
              aria-valuenow={currentStep}
              aria-valuemin={1}
              aria-valuemax={totalSteps}
              aria-label={`Carousel progress: Slide ${currentStep} of ${totalSteps}`}
            >
              {Array.from({ length: totalSteps }).map((_, i) => (
                <div
                  key={i}
                  aria-hidden="true"
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i + 1 === currentStep
                      ? 'w-12 bg-primary'
                      : i + 1 < currentStep
                        ? 'w-4 bg-white/40'
                        : 'w-4 bg-white/20'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
