import { motion } from 'motion/react';
import { Heart, MapPin, Coffee, Users, Sun, Wifi } from 'lucide-react';

export default function WhyUs() {
  const reasons = [
    { icon: <MapPin className="text-terracotta" size={24} />, title: "Stunning Lake View", desc: "Unobstructed views of Lake Pichola and the City Palace." },
    { icon: <Sun className="text-terracotta" size={24} />, title: "Cozy Rooftop Vibe", desc: "A peaceful escape with warm lighting and comfortable seating." },
    { icon: <Heart className="text-terracotta" size={24} />, title: "Friendly Staff", desc: "Welcoming hospitality that makes you feel right at home." },
    { icon: <Coffee className="text-terracotta" size={24} />, title: "Freshly Cooked Food", desc: "Soulful meals prepared daily with locally sourced ingredients." },
    { icon: <Users className="text-terracotta" size={24} />, title: "Perfect for Everyone", desc: "Ideal for couples, friends, and solo travelers seeking peace." },
    { icon: <Wifi className="text-terracotta" size={24} />, title: "Work & Relax", desc: "Fast WiFi and plenty of power outlets for digital nomads." },
  ];

  return (
    <section className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-4"
          >
            Why People Love Us
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-ink leading-tight"
          >
            More Than Just a Café
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-ink/5"
            >
              <div className="bg-beige w-12 h-12 rounded-full flex items-center justify-center mb-6">
                {reason.icon}
              </div>
              <h3 className="font-serif text-xl text-ink mb-3">{reason.title}</h3>
              <p className="text-ink/60 font-light leading-relaxed text-sm">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
