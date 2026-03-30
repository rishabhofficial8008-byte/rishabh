import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative w-full aspect-[4/5] rounded-[3rem] overflow-hidden border border-text-main/5 shadow-2xl">
            {/* About Image Placeholder */}
            <img
              src="myphoto8.jpeg"
              alt="Rishabh Yadav - About"
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            
            <div className="absolute bottom-10 left-10 right-10">
              <p className="text-2xl font-display font-bold leading-tight text-white">
                "Ambitious, practical, and growth-oriented."
              </p>
            </div>
          </div>
          
          {/* Decorative glass card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="absolute -bottom-6 -right-6 glass p-8 rounded-3xl shadow-2xl border border-text-main/5"
          >
            <p className="text-4xl font-display font-bold text-accent">01</p>
            <p className="text-sm font-bold uppercase tracking-widest text-text-muted/40">Founder Mindset</p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">About Me</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight text-text-main">
            Driven by Purpose, <br />
            <span className="text-text-muted/40">Building My Legacy.</span>
          </h2>
          <div className="space-y-6 text-lg text-text-muted leading-relaxed">
            <p>
              I am Rishabh Yadav, a self-driven individual with a clear vision for the future. Based in the spiritual heart of India, Varanasi, I combine traditional values with a modern, ambitious outlook on life and business.
            </p>
            <p>
              My journey is defined by a relentless pursuit of growth. I believe in being practical and results-oriented, focusing on building something that truly matters. Whether it's mastering a new skill or making a strategic decision, I approach every challenge with a founder's mindset.
            </p>
            <p>
              I am passionate about technology, finance, and the mechanics of success. My goal is to create impactful work that not only achieves financial independence but also leaves a lasting mark on the world.
            </p>
          </div>
          
          <div className="mt-12 grid grid-cols-2 gap-8">
            <div>
              <p className="text-3xl font-display font-bold text-text-main mb-1">20+</p>
              <p className="text-sm font-bold uppercase tracking-widest text-text-muted/40">Goals Set</p>
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-text-main mb-1">100%</p>
              <p className="text-sm font-bold uppercase tracking-widest text-text-muted/40">Commitment</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
