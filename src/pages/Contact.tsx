import { motion } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Get In <span className="text-gold italic">Touch</span></h1>
          <p className="text-xl text-chocolate/60 max-w-2xl mx-auto">
            Have a question or ready to place an order? We're here to help you sweeten your celebration.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div className="bg-soft-pink/30 p-10 rounded-[48px] space-y-8">
              <h2 className="text-3xl font-bold mb-4">Contact Information</h2>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-gold">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-chocolate/40 font-bold uppercase tracking-widest">Call Us</p>
                  <p className="text-xl font-bold">+1 (234) 567-890</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-gold">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-chocolate/40 font-bold uppercase tracking-widest">Email Us</p>
                  <p className="text-xl font-bold">hello@chibabysdelight.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm text-gold">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-chocolate/40 font-bold uppercase tracking-widest">Visit Us</p>
                  <p className="text-xl font-bold">123 Pastry Lane, Sweet City</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/1234567890" 
                className="flex-1 bg-[#25D366] text-white px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center space-x-3 hover:scale-105 transition-transform shadow-lg"
              >
                <MessageCircle size={24} />
                <span>Chat on WhatsApp</span>
              </a>
              <button 
                className="flex-1 bg-chocolate text-cream px-8 py-5 rounded-full font-bold text-lg flex items-center justify-center space-x-3 hover:scale-105 transition-transform shadow-lg"
              >
                <Phone size={24} />
                <span>Call to Order</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-white p-12 rounded-[48px] shadow-xl border border-soft-pink/30"
          >
            <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate/60 ml-2">Your Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-chocolate/60 ml-2">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="w-full bg-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-chocolate/60 ml-2">Subject</label>
                <select className="w-full bg-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold">
                  <option>Custom Cake Inquiry</option>
                  <option>Order Question</option>
                  <option>Event Catering</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-chocolate/60 ml-2">Your Message</label>
                <textarea rows={4} placeholder="How can we help you?" className="w-full bg-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-gold resize-none"></textarea>
              </div>
              <button className="w-full bg-gold text-chocolate font-bold py-5 rounded-2xl hover:bg-gold/90 transition-all flex items-center justify-center space-x-3 shadow-lg">
                <Send size={20} />
                <span>Send Message</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
