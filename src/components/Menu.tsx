import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const menuData = {
  "Coffee": [
    { name: "Classic Cappuccino", desc: "Rich espresso with steamed milk and deep layer of foam", price: "₹180", img: "https://images.unsplash.com/photo-1534687941688-651ccaafbff8?w=500&auto=format&fit=crop&q=60" },
    { name: "Iced Caramel Latte", desc: "Espresso, milk, caramel syrup, served over ice", price: "₹220", img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500&auto=format&fit=crop&q=60" },
    { name: "Pour Over", desc: "Single origin beans, manually brewed for clarity", price: "₹200", img: "https://images.unsplash.com/photo-1495474472207-464ba52313c2?w=500&auto=format&fit=crop&q=60" },
  ],
  "Breakfast": [
    { name: "Fluffy Pancakes", desc: "Served with maple syrup, fresh berries, and whipped cream", price: "₹250", img: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=500&auto=format&fit=crop&q=60" },
    { name: "Avocado Toast", desc: "Smashed avocado on sourdough with cherry tomatoes", price: "₹280", img: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=500&auto=format&fit=crop&q=60" },
    { name: "Eggs Benedict", desc: "Poached eggs, hollandaise sauce on toasted English muffin", price: "₹300", img: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500&auto=format&fit=crop&q=60" },
  ],
  "Italian": [
    { name: "Truffle Mushroom Pasta", desc: "Creamy penne with wild mushrooms and truffle oil", price: "₹350", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500&auto=format&fit=crop&q=60" },
    { name: "Margherita Pizza", desc: "Wood-fired crust, San Marzano tomatoes, fresh mozzarella", price: "₹400", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60" },
  ],
  "Multi-cuisine": [
    { name: "Paneer Tikka Bowl", desc: "Grilled paneer, mint chutney, served with jeera rice", price: "₹320", img: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500&auto=format&fit=crop&q=60" },
    { name: "Thai Green Curry", desc: "Authentic green curry with vegetables and jasmine rice", price: "₹380", img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=500&auto=format&fit=crop&q=60" },
  ],
  "Snacks": [
    { name: "Loaded Nachos", desc: "Crispy tortillas, melted cheese, jalapeños, and salsa", price: "₹260", img: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&auto=format&fit=crop&q=60" },
    { name: "Garlic Bread", desc: "Toasted baguette with garlic butter and herbs", price: "₹180", img: "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=500&auto=format&fit=crop&q=60" },
  ],
  "Drinks": [
    { name: "Sunset Mocktail", desc: "Refreshing blend of orange, peach, and sparkling water", price: "₹190", img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?w=500&auto=format&fit=crop&q=60" },
    { name: "Fresh Watermelon Juice", desc: "Cold-pressed watermelon with a hint of mint", price: "₹150", img: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=500&auto=format&fit=crop&q=60" },
  ]
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Coffee");

  return (
    <section id="menu" className="py-24 bg-beige">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="uppercase tracking-[0.2em] text-terracotta text-sm font-semibold mb-4"
          >
            Soulful Food
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl text-ink leading-tight"
          >
            Taste the Passion
          </motion.h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.keys(menuData).map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm uppercase tracking-widest transition-all duration-300 ${
                activeCategory === category 
                  ? 'bg-terracotta text-white shadow-md' 
                  : 'bg-white text-ink/70 hover:bg-white/80'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {menuData[activeCategory as keyof typeof menuData].map((item, index) => (
                <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={item.img} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-serif text-xl text-ink font-medium">{item.name}</h3>
                      <span className="text-terracotta font-medium">{item.price}</span>
                    </div>
                    <p className="text-ink/60 text-sm font-light leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
        <div className="text-center mt-16">
          <a href="#" className="inline-block border-b border-terracotta text-terracotta uppercase tracking-widest text-sm pb-1 hover:text-terracotta-dark transition-colors">
            Download Full Menu
          </a>
        </div>
      </div>
    </section>
  );
}
