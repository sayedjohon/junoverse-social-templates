
import { SlideLayout } from './SlideLayout';

interface SlideHookProps {
  title: string;
  subtitle?: string;
  highlightWords?: string[];
  imageUrl?: string;
  totalSteps?: number;
}

export const SlideHook: React.FC<SlideHookProps> = ({
  title,
  subtitle,
  highlightWords = [],
  imageUrl,
  totalSteps = 5
}) => {
  // Function to wrap highlighted words in a span
  const renderTitle = () => {
    let result = title;
    highlightWords.forEach(word => {
      // Very basic replace, ideally you'd want something more robust for real-world
      result = result.replace(
        new RegExp(`(${word})`, 'gi'),
        `<span class="text-primary font-black">$1</span>`
      );
    });
    return <h1 className="text-[120px] leading-[1.1] font-bold tracking-tight text-white uppercase drop-shadow-xl" dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <SlideLayout currentStep={1} totalSteps={totalSteps}>
      {/* Optional Background Image */}
      {imageUrl && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-darker via-dark/80 to-transparent z-10" />
          <img
            src={imageUrl}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover opacity-60 mix-blend-overlay"
          />
        </div>
      )}

      <div className="relative z-20 flex flex-col justify-center h-full px-8 -mt-20">
        <div className="space-y-12">
          {subtitle && (
            <div className="inline-block border border-primary/50 bg-primary/10 px-6 py-2 rounded-full">
              <span className="text-primary font-bold tracking-widest uppercase text-2xl">
                {subtitle}
              </span>
            </div>
          )}

          <div className="max-w-[900px]">
            {renderTitle()}
          </div>

          <div className="w-24 h-4 bg-primary rounded-full mt-12 shadow-[0_0_30px_rgba(191,64,191,0.5)]" />
        </div>
      </div>
    </SlideLayout>
  );
};
