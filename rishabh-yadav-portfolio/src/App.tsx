/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import HobbiesGoals from './components/HobbiesGoals';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import { motion } from 'motion/react';

function Footer() {
  return (
    <footer className="py-12 border-t border-text-main/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-2xl font-display font-bold tracking-tighter text-text-main">
          RY<span className="text-accent">.</span>
        </div>
        <p className="text-text-muted/40 text-sm font-medium">
          © {new Date().getFullYear()} Rishabh Yadav. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#home" className="text-sm font-bold uppercase tracking-widest text-text-muted/40 hover:text-accent transition-colors">Home</a>
          <a href="#about" className="text-sm font-bold uppercase tracking-widest text-text-muted/40 hover:text-accent transition-colors">About</a>
          <a href="#contact" className="text-sm font-bold uppercase tracking-widest text-text-muted/40 hover:text-accent transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-bg-main selection:bg-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <HobbiesGoals />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      
      {/* Custom Cursor or Background Glow */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="fixed top-0 left-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none -z-10"
      />
    </div>
  );
}
