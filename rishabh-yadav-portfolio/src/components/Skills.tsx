import { motion } from 'motion/react';
import { Brain, Zap, Cpu, Lightbulb } from 'lucide-react';

const skills = [
  {
    name: 'Problem Solving',
    icon: <Brain className="text-accent" size={32} />,
    description: 'Approaching challenges with a logical and analytical mindset to find effective solutions.',
    level: 95,
  },
  {
    name: 'Decision Making',
    icon: <Zap className="text-accent" size={32} />,
    description: 'Taking decisive action based on practical insights and long-term goals.',
    level: 90,
  },
  {
    name: 'Basic Tech Understanding',
    icon: <Cpu className="text-accent" size={32} />,
    description: 'Grasping the core concepts of modern technology to leverage it for growth.',
    level: 85,
  },
  {
    name: 'Fast Learning Ability',
    icon: <Lightbulb className="text-accent" size={32} />,
    description: 'Quickly adapting to new environments and mastering complex information.',
    level: 98,
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-accent font-bold uppercase tracking-widest text-sm mb-4 block"
          >
            My Expertise
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6 text-text-main"
          >
            Core <span className="text-text-muted/40">Competencies.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-text-muted max-w-2xl mx-auto text-lg"
          >
            A blend of practical intelligence and a relentless drive for mastery.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass p-10 rounded-[2.5rem] group hover:border-accent/30 transition-all duration-500"
            >
              <div className="flex items-start justify-between mb-8">
                <div className="p-4 bg-text-main/5 rounded-2xl group-hover:bg-accent/10 transition-colors">
                  {skill.icon}
                </div>
                <span className="text-4xl font-display font-bold text-text-main/10 group-hover:text-accent/20 transition-colors">
                  {skill.level}%
                </span>
              </div>
              <h3 className="text-2xl font-display font-bold mb-4 text-text-main">{skill.name}</h3>
              <p className="text-text-muted mb-8 leading-relaxed">
                {skill.description}
              </p>
              
              {/* Progress Bar */}
              <div className="h-2 w-full bg-text-main/5 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="h-full bg-gradient-to-r from-accent to-accent-hover rounded-full"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
