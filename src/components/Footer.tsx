import { Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  const instaImages = [
    "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&auto=format&fit=crop&q=60",
    "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=300&auto=format&fit=crop&q=60"
  ];

  return (
    <footer className="bg-ink text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl mb-6">Backyard Café</h3>
            <p className="text-white/60 font-light leading-relaxed mb-8 text-sm">
              A hidden rooftop gem in Udaipur offering breathtaking views of Lake Pichola, soulful food, and unforgettable vibes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-terracotta hover:border-terracotta transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Quick Links</h4>
            <ul className="space-y-4 text-white/60 font-light text-sm">
              <li><a href="#about" className="hover:text-terracotta transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-terracotta transition-colors">Food Menu</a></li>
              <li><a href="#gallery" className="hover:text-terracotta transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-terracotta transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-serif text-xl mb-6 flex items-center gap-2">
              <Instagram size={20} />
              Follow Our Journey
            </h4>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {instaImages.map((img, i) => (
                <a key={i} href="#" className="block aspect-square overflow-hidden rounded-md group relative">
                  <img 
                    src={img} 
                    alt="Instagram Post" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Instagram size={20} className="text-white" />
                  </div>
                </a>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-terracotta hover:text-white transition-colors text-sm uppercase tracking-widest">
              @backyardcafe_udaipur
            </a>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-xs font-light">
          <p>&copy; {new Date().getFullYear()} Backyard Café Udaipur. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
