
import { SlideHook } from './components/SlideHook';
import { SlideContent } from './components/SlideContent';
import { SlideCTA } from './components/SlideCTA';

function App() {
  return (
    <div className="min-h-screen bg-neutral-900 p-8 flex flex-col items-center gap-16 overflow-y-auto">
      <header className="text-center w-full max-w-4xl">
        <h1 className="text-white text-4xl font-bold mb-4 font-inter">JunoverseAI Carousel Preview</h1>
        <p className="text-neutral-400">Scroll down to view all slide templates at 1080x1350 resolution.</p>
      </header>

      {/* Container to scale down slides for easier viewing on smaller screens */}
      <main className="flex flex-col gap-16 pb-16 transform origin-top scale-[0.6] sm:scale-[0.8] md:scale-100 transition-transform">

        {/* Slide 1: Hook */}
        <section aria-labelledby="slide-hook-title" className="flex flex-col gap-4 items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <h2 id="slide-hook-title" className="bg-neutral-800 text-neutral-300 w-full py-2 px-4 rounded-t-xl text-center font-mono text-sm border-b border-neutral-700">
            Slide Type A: Hook
          </h2>
          <SlideHook
            title="Stop writing bad Prompts"
            subtitle="AI Tip of the Day"
            highlightWords={["bad", "Prompts"]}
            imageUrl="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1080&h=1350"
          />
        </section>

        {/* Slide 2: Content */}
        <section aria-labelledby="slide-content-title" className="flex flex-col gap-4 items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <h2 id="slide-content-title" className="bg-neutral-800 text-neutral-300 w-full py-2 px-4 rounded-t-xl text-center font-mono text-sm border-b border-neutral-700">
            Slide Type B: Content
          </h2>
          <SlideContent
            stepNumber={2}
            title="Use the 'Role-Play' Framework"
            prompt="Act as an expert copywriter with 10 years of experience in the tech industry. Write a 500-word blog post about the benefits of AI in marketing, focusing on personalization and efficiency."
          />
        </section>

        {/* Slide 3: CTA */}
        <section aria-labelledby="slide-cta-title" className="flex flex-col gap-4 items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <h2 id="slide-cta-title" className="bg-neutral-800 text-neutral-300 w-full py-2 px-4 rounded-t-xl text-center font-mono text-sm border-b border-neutral-700">
            Slide Type C: Call to Action
          </h2>
          <SlideCTA
            keyword="READY"
            offer="Prompt Masterclass PDF"
          />
        </section>

      </main>
    </div>
  );
}

export default App;
