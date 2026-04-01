import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[3/4] rounded-2xl overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
              alt="Cafe Owner pouring coffee" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-beige p-8 rounded-2xl max-w-xs hidden md:block shadow-xl">
            <p className="font-serif italic text-xl text-ink leading-snug">
              "We built this place not just to serve coffee, but to create a feeling of home."
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center"
        >
          <p className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-4">
            Our Story
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight mb-8">
            A Passion-Driven Place with Warm Hospitality
          </h2>
          
          <div className="space-y-6 text-ink/70 font-light leading-relaxed">
            <p>
              Backyard Café started as a small dream to create a sanctuary above the bustling streets of Udaipur. We wanted a place where travelers and locals could meet, share stories, and enjoy the simple pleasure of a perfectly brewed cup of coffee.
            </p>
            <p>
              Every dish we serve is freshly prepared with love, giving you that comforting, homemade feeling. Our owner is always around, ensuring every guest feels like they're visiting a friend's home rather than a commercial café.
            </p>
            <p>
              It's the positive energy, the personal touch, and the breathtaking views of Lake Pichola that make Backyard Café truly special.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <div>
              <h4 className="font-serif text-2xl text-terracotta mb-2">Fresh</h4>
              <p className="text-sm text-ink/60 uppercase tracking-widest">Prepared Daily</p>
            </div>
            <div>
              <h4 className="font-serif text-2xl text-terracotta mb-2">Local</h4>
              <p className="text-sm text-ink/60 uppercase tracking-widest">Sourced Ingredients</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
