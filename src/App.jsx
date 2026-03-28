import React from 'react';
import SlideHook from './components/SlideHook';
import SlideContent from './components/SlideContent';
import SlideCTA from './components/SlideCTA';

function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] p-8 font-archivo-narrow">

      <div className="max-w-6xl mx-auto space-y-12">

        {/* Header */}
        <header className="text-center space-y-4 pt-12">
          <h1 className="text-5xl font-black tracking-tight text-white uppercase">
            Junoverse <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">Premium Tech</span>
          </h1>
          <p className="text-neutral-400 font-medium text-lg max-w-2xl mx-auto">
            High-contrast minimal social templates for 1080x1350 Instagram carousels.
          </p>
        </header>

        {/* Carousel Preview Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20 justify-items-center">

          {/* Slide 1 */}
          <div className="w-full flex flex-col items-center">
            <h2 className="text-white/60 font-bold mb-4 tracking-widest text-sm uppercase">01 / The Hook</h2>
            <div className="w-full rounded-2xl overflow-hidden ring-4 ring-white/5 shadow-2xl">
              <SlideHook />
            </div>
          </div>

          {/* Slide 2 */}
          <div className="w-full flex flex-col items-center">
            <h2 className="text-white/60 font-bold mb-4 tracking-widest text-sm uppercase">02 / Content</h2>
            <div className="w-full rounded-2xl overflow-hidden ring-4 ring-white/5 shadow-2xl">
              <SlideContent />
            </div>
          </div>

          {/* Slide 3 */}
          <div className="w-full flex flex-col items-center">
            <h2 className="text-white/60 font-bold mb-4 tracking-widest text-sm uppercase">03 / CTA</h2>
            <div className="w-full rounded-2xl overflow-hidden ring-4 ring-white/5 shadow-2xl">
              <SlideCTA />
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

export default App;
