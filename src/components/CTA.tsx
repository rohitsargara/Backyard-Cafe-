import { motion } from 'motion/react';

export default function CTA() {
  return (
    <section className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" 
          alt="Cafe Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-ink/80"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-6xl text-white leading-tight mb-6"
        >
          Visit Today & Experience the Vibe
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto"
        >
          Limited seating during sunset hours. Find us near Lake Pichola and reserve your spot for an unforgettable evening.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a 
            href="#contact" 
            className="px-8 py-4 bg-terracotta text-white rounded-full uppercase tracking-widest text-sm hover:bg-terracotta-dark transition-colors w-full sm:w-auto"
          >
            Reserve Your Spot
          </a>
          <a 
            href="https://wa.me/1234567890" 
            target="_blank" 
            rel="noopener noreferrer"
            className="px-8 py-4 bg-[#25D366] text-white rounded-full uppercase tracking-widest text-sm hover:bg-[#20bd5a] transition-colors w-full sm:w-auto flex items-center justify-center gap-2"
          >
            WhatsApp Us
          </a>
        </motion.div>
      </div>
    </section>
  );
}
