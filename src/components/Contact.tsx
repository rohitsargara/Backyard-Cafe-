import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-4">
            Find Us
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-ink leading-tight mb-8">
            Near Lake Pichola
          </h2>
          
          <div className="space-y-8 mb-10">
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-terracotta shadow-sm">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-serif text-xl text-ink mb-1">Address</h4>
                <p className="text-ink/70 font-light text-sm leading-relaxed">
                  Backyard Café, Rooftop Level<br />
                  Chandpole, Near Lake Pichola<br />
                  Udaipur, Rajasthan 313001
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-terracotta shadow-sm">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-serif text-xl text-ink mb-1">Timing</h4>
                <p className="text-ink/70 font-light text-sm leading-relaxed">
                  Monday - Sunday<br />
                  9:00 AM – 10:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-full text-terracotta shadow-sm">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-serif text-xl text-ink mb-1">Contact</h4>
                <p className="text-ink/70 font-light text-sm leading-relaxed">
                  +91 98765 43210<br />
                  hello@backyardcafeudaipur.com
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="h-[400px] lg:h-auto rounded-2xl overflow-hidden shadow-lg border border-ink/5"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14513.725178696765!2d73.67292435!3d24.57599025!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3967e56550a14411%3A0xdbd8c28455b868b0!2sLake%20Pichola!5e0!3m2!1sen!2sin!4v1709660000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Location"
          ></iframe>
        </motion.div>

      </div>
    </section>
  );
}
