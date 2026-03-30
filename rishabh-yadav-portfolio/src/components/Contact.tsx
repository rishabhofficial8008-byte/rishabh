import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Send, X as CloseIcon } from 'lucide-react';

export default function Contact() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight text-text-main">
              Let's Build Something <br />
              <span className="text-text-muted/40">Incredible Together.</span>
            </h2>
            <p className="text-lg text-text-muted mb-12 max-w-md leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-text-main/5 rounded-2xl group-hover:bg-accent/10 transition-colors">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-muted/40 font-bold uppercase tracking-widest mb-1">Email Me</p>
                  <a href="mailto:rishabhofficial8008@gmail.com" className="text-lg font-bold text-text-main hover:text-accent transition-colors">
                    rishabhofficial8008@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-text-main/5 rounded-2xl group-hover:bg-accent/10 transition-colors">
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-muted/40 font-bold uppercase tracking-widest mb-1">Call Me</p>
                  <a href="tel:+918840291038" className="text-lg font-bold text-text-main hover:text-accent transition-colors">
                    +91 88402 91038
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-text-main/5 rounded-2xl group-hover:bg-accent/10 transition-colors">
                  <MapPin className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-xs text-text-muted/40 font-bold uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-bold text-text-main">Varanasi, Uttar Pradesh, India</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="https://www.instagram.com/rishabhaii?igsh=MXI4bHZnc3A5MG1iNw==" target="_blank" rel="noopener noreferrer" className="p-4 bg-text-main/5 rounded-2xl hover:bg-accent/10 text-text-main hover:text-accent transition-all border border-text-main/5">
                <Instagram size={24} />
              </a>
              <a href="https://www.facebook.com/share/1DbEquytWW/" target="_blank" rel="noopener noreferrer" className="p-4 bg-text-main/5 rounded-2xl hover:bg-accent/10 text-text-main hover:text-accent transition-all border border-text-main/5">
                <Facebook size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="glass p-10 rounded-[3rem] border border-text-main/5 shadow-2xl relative"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted/40 ml-2">Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-text-main/5 border border-text-main/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent focus:bg-text-main/10 transition-all text-text-main placeholder:text-text-muted/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted/40 ml-2">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-text-main/5 border border-text-main/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent focus:bg-text-main/10 transition-all text-text-main placeholder:text-text-muted/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-text-muted/40 ml-2">Your Message</label>
                <textarea
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-text-main/5 border border-text-main/5 rounded-2xl px-6 py-4 focus:outline-none focus:border-accent focus:bg-text-main/10 transition-all text-text-main placeholder:text-text-muted/20 resize-none"
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowPopup(true)}
                className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-bold rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-accent/20"
              >
                Send Message <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>

      {/* Coming Soon Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowPopup(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="glass p-8 rounded-[2rem] max-w-md w-full border border-text-main/10 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-6 right-6 text-text-muted/40 hover:text-text-main transition-colors"
                onClick={() => setShowPopup(false)}
              >
                <CloseIcon size={24} />
              </button>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Send className="text-accent" size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 text-text-main">Coming Soon!</h3>
                <p className="text-text-muted leading-relaxed mb-8">
                  This feature is coming soon. In the meantime, please contact me directly on WhatsApp for a faster response.
                </p>
                <div className="flex flex-col gap-3">
                  <a
                    href="https://wa.me/918840291038"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2"
                  >
                    Contact on WhatsApp
                  </a>
                  <button
                    onClick={() => setShowPopup(false)}
                    className="w-full py-4 bg-text-main/5 hover:bg-text-main/10 text-text-muted font-bold rounded-2xl transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
