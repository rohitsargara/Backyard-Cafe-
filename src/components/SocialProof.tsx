import { motion } from 'motion/react';
import { Star } from 'lucide-react';

export default function SocialProof() {
  const reviews = [
    "Best lake view café in Udaipur.",
    "Amazing vibe & peaceful atmosphere.",
    "Perfect place to relax & chill."
  ];

  return (
    <section className="py-16 bg-white border-b border-ink/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <div className="flex items-center gap-1 text-terracotta mb-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="currentColor" />
              ))}
            </div>
            <p className="font-serif text-2xl text-ink">4.8+ Rating</p>
            <p className="text-sm text-ink/60 uppercase tracking-widest">Loved by 1000+ visitors</p>
          </div>
        </div>

        <div className="flex-1 overflow-hidden relative w-full md:w-auto">
          <div className="flex space-x-8 animate-marquee whitespace-nowrap">
            {[...reviews, ...reviews, ...reviews].map((review, index) => (
              <span key={index} className="text-lg md:text-xl font-serif italic text-ink/80">
                "{review}"
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
