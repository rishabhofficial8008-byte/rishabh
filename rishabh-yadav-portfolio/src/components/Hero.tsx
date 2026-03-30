import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
      {/* Background Gradient Animation */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-yellow-500/5 rounded-full blur-[150px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1.5 rounded-full bg-text-main/5 border border-text-main/10 text-accent text-xs font-bold uppercase tracking-widest mb-6"
          >
            driven by ambition guided by purpose
          </motion.span>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tight leading-none mb-6 pr-4 pb-2 break-words text-text-main">
            Rishabh <br />
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover pr-2 pb-2">
              Yadav
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-text-muted font-medium mb-8 max-w-lg leading-relaxed">
            Focused on Growth, Building My Future.
          </p>
          <p className="text-lg text-text-main/40 mb-10 max-w-md">
            I am a self-driven individual passionate about growth, learning, and building something valuable.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-accent/20"
            >
              Get in touch <ArrowRight size={20} />
            </motion.a>
            <motion.a
              href="#gallery"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-text-main/5 hover:bg-text-main/10 border border-text-main/10 text-text-main font-bold rounded-2xl transition-all"
            >
              View Gallery
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            {/* Profile Image Placeholder */}
            <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden border-2 border-text-main/5 shadow-2xl">
              <img
                src="myphoto7.jpeg"
                alt="Rishabh Yadav"
                className="w-full h-full object-cover transition-all duration-700"
              />
              {/* Overlay for premium feel */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
