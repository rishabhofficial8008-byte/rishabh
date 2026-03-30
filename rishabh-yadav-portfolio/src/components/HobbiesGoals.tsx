import { motion } from 'motion/react';
import { Monitor, TrendingUp, Car, Plane, Utensils, Target, ShieldCheck, Rocket, Building, Activity, Globe } from 'lucide-react';

const hobbies = [
  { name: 'Technology', icon: <Monitor size={24} /> },
  { name: 'Finance', icon: <TrendingUp size={24} /> },
  { name: 'Real Estate', icon: <Building size={24} /> },
  { name: 'Health Care', icon: <Activity size={24} /> },
  { name: 'Geo Politics', icon: <Globe size={24} /> },
  { name: 'Cars', icon: <Car size={24} /> },
  { name: 'Travel', icon: <Plane size={24} /> },
  { name: 'Food Exploration', icon: <Utensils size={24} /> },
];

const goals = [
  {
    title: 'Build a successful business',
    icon: <Rocket className="text-accent" size={32} />,
    description: 'Creating a scalable and impactful venture that solves real-world problems.',
  },
  {
    title: 'Achieve financial independence',
    icon: <ShieldCheck className="text-accent" size={32} />,
    description: 'Building sustainable wealth and freedom through strategic investments.',
  },
  {
    title: 'Create impactful work',
    icon: <Target className="text-accent" size={32} />,
    description: 'Leaving a legacy through meaningful contributions and innovation.',
  },
];

export default function HobbiesGoals() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24">
        {/* Hobbies Section */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Interests
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold mb-12 text-text-main"
          >
            Passions & <span className="text-text-muted/40">Hobbies.</span>
          </motion.h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {hobbies.map((hobby, i) => (
              <motion.div
                key={hobby.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="glass p-6 rounded-2xl flex items-center gap-4 group"
              >
                <div className="p-3 bg-text-main/5 rounded-xl group-hover:bg-accent/10 transition-colors text-text-main">
                  {hobby.icon}
                </div>
                <span className="font-bold text-lg text-text-main">{hobby.name}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Goals Section */}
        <div>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            Vision
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl font-display font-bold mb-12 text-text-main"
          >
            Future <span className="text-text-muted/40">Milestones.</span>
          </motion.h2>
          
          <div className="space-y-6">
            {goals.map((goal, i) => (
              <motion.div
                key={goal.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass p-8 rounded-3xl flex gap-6 group hover:border-accent/30 transition-all duration-500"
              >
                <div className="shrink-0 p-4 bg-text-main/5 rounded-2xl group-hover:bg-accent/10 transition-colors h-fit">
                  {goal.icon}
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold mb-2 text-text-main">{goal.title}</h3>
                  <p className="text-text-muted leading-relaxed">{goal.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
