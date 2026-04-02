import { motion } from 'motion/react';
import { ShoppingBag, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Order() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Place Your <span className="text-gold italic">Order</span></h1>
          <p className="text-xl text-chocolate/60">
            Choose your preferred way to order. We're ready to bake for you!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-10 rounded-[48px] shadow-sm border border-soft-pink/30 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl transition-all"
          >
            <div className="w-24 h-24 bg-soft-pink rounded-3xl flex items-center justify-center text-chocolate">
              <ShoppingBag size={48} />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl font-bold mb-2">Order Online</h2>
              <p className="text-chocolate/60 text-lg mb-6">Browse our menu and place your order directly through our website.</p>
              <Link to="/menu" className="inline-flex items-center bg-chocolate text-cream px-8 py-4 rounded-full font-bold hover:bg-chocolate/90 transition-all">
                Go to Menu <ArrowRight size={18} className="ml-2" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-10 rounded-[48px] shadow-sm border border-soft-pink/30 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl transition-all"
          >
            <div className="w-24 h-24 bg-[#25D366]/10 rounded-3xl flex items-center justify-center text-[#25D366]">
              <MessageCircle size={48} />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl font-bold mb-2">WhatsApp Order</h2>
              <p className="text-chocolate/60 text-lg mb-6">Chat with our team directly for custom requests and quick orders.</p>
              <a href="https://wa.me/1234567890" className="inline-flex items-center bg-[#25D366] text-white px-8 py-4 rounded-full font-bold hover:bg-[#25D366]/90 transition-all">
                Chat on WhatsApp <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white p-10 rounded-[48px] shadow-sm border border-soft-pink/30 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl transition-all"
          >
            <div className="w-24 h-24 bg-gold/10 rounded-3xl flex items-center justify-center text-gold">
              <Phone size={48} />
            </div>
            <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl font-bold mb-2">Call to Order</h2>
              <p className="text-chocolate/60 text-lg mb-6">Prefer to speak with us? Give us a call to place your order over the phone.</p>
              <a href="tel:+1234567890" className="inline-flex items-center bg-gold text-chocolate px-8 py-4 rounded-full font-bold hover:bg-gold/90 transition-all">
                Call +1 (234) 567-890 <ArrowRight size={18} className="ml-2" />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 bg-chocolate text-cream p-12 rounded-[48px] text-center">
          <h3 className="text-2xl font-bold mb-4">Need a Custom Cake?</h3>
          <p className="text-cream/70 mb-8 max-w-xl mx-auto">For personalized designs, wedding cakes, and large event catering, please use our custom inquiry form.</p>
          <Link to="/custom-cakes" className="inline-flex items-center text-gold font-bold hover:translate-x-2 transition-transform">
            Custom Cake Inquiry <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}
