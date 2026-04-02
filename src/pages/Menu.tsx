import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Search } from 'lucide-react';

const categories = ["All", "Cakes", "Cupcakes", "Pastries", "Dessert Boxes", "Small Chops"];

const menuItems = [
  {
    id: 1,
    name: "Classic Vanilla Bean Cake",
    category: "Cakes",
    price: 45,
    desc: "Light and fluffy vanilla sponge with Madagascar vanilla bean buttercream.",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Red Velvet Dream",
    category: "Cakes",
    price: 50,
    desc: "Rich cocoa layers with our signature tangy cream cheese frosting.",
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Salted Caramel Cupcakes",
    category: "Cupcakes",
    price: 24,
    desc: "Box of 6. Caramel-filled chocolate sponge with salted caramel frosting.",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Almond Croissant",
    category: "Pastries",
    price: 6,
    desc: "Double-baked flaky pastry filled with rich almond frangipane.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Celebration Dessert Box",
    category: "Dessert Boxes",
    price: 65,
    desc: "A mix of brownies, cookies, macarons, and mini cupcakes.",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "Spicy Meat Pie",
    category: "Small Chops",
    price: 15,
    desc: "Box of 10. Traditional flaky pastry filled with seasoned minced meat.",
    image: "https://images.unsplash.com/photo-1601050690597-df056fb01793?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-32 pb-24 min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Sweet <span className="text-gold italic">Menu</span></h1>
          <p className="text-xl text-chocolate/60 max-w-2xl mx-auto">
            Explore our handcrafted selection of treats, from signature cakes to flaky pastries.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
                  activeCategory === cat 
                    ? 'bg-chocolate text-cream shadow-lg' 
                    : 'bg-white text-chocolate hover:bg-soft-pink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-chocolate/40" size={20} />
            <input 
              type="text" 
              placeholder="Search treats..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border-none rounded-full px-12 py-3 focus:ring-2 focus:ring-gold shadow-sm"
            />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-soft-pink/30 flex flex-col h-full"
              >
                <div className="h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold leading-tight">{item.name}</h3>
                    <span className="text-gold font-bold text-xl">${item.price}</span>
                  </div>
                  <p className="text-chocolate/60 mb-8 flex-grow">{item.desc}</p>
                  <button className="w-full bg-soft-pink text-chocolate font-bold py-4 rounded-2xl hover:bg-chocolate hover:text-cream transition-all flex items-center justify-center space-x-2">
                    <ShoppingBag size={18} />
                    <span>Add to Order</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-24">
            <p className="text-2xl text-chocolate/40 font-serif italic">No treats found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
