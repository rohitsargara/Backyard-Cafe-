import { motion } from 'motion/react';

export default function Experience() {
  const experiences = [
    {
      title: "Rooftop Lake View",
      desc: "Watch the sun dip below the Aravalli hills, painting Lake Pichola in hues of gold and crimson.",
      img: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1974&auto=format&fit=crop"
    },
    {
      title: "Morning Coffee Spot",
      desc: "Start your day with freshly brewed artisanal coffee and the gentle morning breeze.",
      img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop"
    },
    {
      title: "Live Music Vibes",
      desc: "Unwind on weekends with soulful acoustic performances under the starry sky.",
      img: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2064&auto=format&fit=crop"
    },
    {
      title: "Peaceful Escape",
      desc: "Leave the city noise behind. Find your cozy corner to read, work, or simply breathe.",
      img: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-4"
          >
            The Experience
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-ink leading-tight"
          >
            Escape the chaos of the city and step into a peaceful rooftop where every sip feels special.
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group ${index % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <div className="overflow-hidden rounded-2xl aspect-[4/5] mb-6 relative">
                <img 
                  src={exp.img} 
                  alt={exp.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl text-ink mb-3">{exp.title}</h3>
              <p className="text-ink/70 font-light leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
