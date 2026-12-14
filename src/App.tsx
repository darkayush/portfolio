import React from 'react';
import { LenisProvider } from './components/LenisProvider';
import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { SkyStory } from './sections/SkyStory';
import { Work } from './sections/Work';
import { Projects } from './sections/Projects';
import { Capabilities } from './sections/Capabilities';
import { Milestones } from './sections/Milestones';
import { Contact } from './sections/Contact';
import { Loader } from './components/Loader';

const App: React.FC = () => (
  <LenisProvider>
    <Loader />
    <Navbar />
    <main className="w-full overflow-x-clip bg-white text-ink">
      <Hero />
      <About />
      {/* Scroll-driven dusk -> night -> dawn scene */}
      <SkyStory />
      <Work />
      <Projects />
      <Capabilities />
      <Milestones />
      <Contact />
    </main>
  </LenisProvider>
);

export default App;
