import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">Our Story: <br /><span className="text-gold italic">Baking Joy Since 2015</span></h1>
            <p className="text-xl text-chocolate/70 mb-6 leading-relaxed">
              At Chibaby’s Delight, we believe that every celebration deserves a centerpiece as unique and special as the occasion itself. What started as a passion project in a small home kitchen has grown into a premium pastry brand loved by families across the city.
            </p>
            <p className="text-xl text-chocolate/70 mb-10 leading-relaxed">
              Our founder, Chibaby, has always had a deep love for the art of baking. Her commitment to quality, attention to detail, and belief in using only the finest ingredients are the cornerstones of everything we create.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-4xl font-bold text-gold mb-1">100%</p>
                <p className="text-chocolate/60 font-medium uppercase tracking-wider text-sm">Natural Ingredients</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-gold mb-1">5000+</p>
                <p className="text-chocolate/60 font-medium uppercase tracking-wider text-sm">Custom Cakes Delivered</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000" 
              alt="Founder Baking" 
              className="rounded-[40px] shadow-2xl"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-soft-pink rounded-full -z-10 blur-3xl opacity-50" />
          </motion.div>
        </div>

        <div className="bg-chocolate text-cream rounded-[48px] p-12 md:p-24 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 italic">"Our mission is to sweeten your life's most precious moments with handcrafted excellence."</h2>
          <p className="text-xl text-cream/70 max-w-3xl mx-auto leading-relaxed">
            Every cake we bake, every pastry we fold, and every dessert box we pack is a testament to our dedication to quality and our passion for bringing joy to your table.
          </p>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-soft-pink rounded-3xl flex items-center justify-center mx-auto text-chocolate text-3xl font-bold">01</div>
            <h3 className="text-2xl font-bold">Uncompromising Quality</h3>
            <p className="text-chocolate/60 leading-relaxed">We never cut corners. From Belgian chocolate to organic berries, only the best makes it into our oven.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-soft-pink rounded-3xl flex items-center justify-center mx-auto text-chocolate text-3xl font-bold">02</div>
            <h3 className="text-2xl font-bold">Artistic Vision</h3>
            <p className="text-chocolate/60 leading-relaxed">Our decorators are true artists, turning your ideas into edible masterpieces that wow your guests.</p>
          </div>
          <div className="text-center space-y-4">
            <div className="w-20 h-20 bg-soft-pink rounded-3xl flex items-center justify-center mx-auto text-chocolate text-3xl font-bold">03</div>
            <h3 className="text-2xl font-bold">Community Heart</h3>
            <p className="text-chocolate/60 leading-relaxed">We're proud to be a local business, supporting our community and sharing the love of baking with everyone.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
