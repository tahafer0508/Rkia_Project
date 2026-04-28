import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import Features from './components/Features';
import Sectors from './components/Sectors';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Stats from './components/Stats';
import Contact from './components/Contact';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-slate-800 bg-brand-gray min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <ProblemSolution />
      <Features />
      <Sectors />
      <Testimonials />
      <Pricing />
      <Contact />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
