import { Link } from 'react-router-dom';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-chocolate text-cream pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold">Chibaby’s Delight</h3>
            <p className="text-cream/70 leading-relaxed">
              Crafting delicious moments with premium ingredients and homemade goodness. Your celebration deserves the best.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-cream/70">
              <li><Link to="/menu" className="hover:text-gold transition-colors">Our Menu</Link></li>
              <li><Link to="/custom-cakes" className="hover:text-gold transition-colors">Custom Cakes</Link></li>
              <li><Link to="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/blog" className="hover:text-gold transition-colors">Baking Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-cream/70">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-gold" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-gold" />
                <span>hello@chibabysdelight.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <MapPin size={18} className="text-gold" />
                <span>123 Pastry Lane, Sweet City</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-cream/70 mb-4">Get sweet updates and special offers.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-cream/10 border border-cream/20 rounded-lg px-4 py-2 focus:outline-none focus:border-gold"
              />
              <button className="bg-gold text-chocolate font-bold py-2 rounded-lg hover:bg-gold/90 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-cream/10 pt-8 text-center text-cream/50 text-sm">
          <p>&copy; {new Date().getFullYear()} Chibaby’s Delight. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
