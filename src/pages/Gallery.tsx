import { motion } from 'motion/react';
import { Instagram } from 'lucide-react';

const galleryImages = [
  { url: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=800", category: "Birthday" },
  { url: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=800", category: "Cupcakes" },
  { url: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800", category: "Dessert Boxes" },
  { url: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=800", category: "Process" },
  { url: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&q=80&w=800", category: "Wedding" },
  { url: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=800", category: "Birthday" },
  { url: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&q=80&w=800", category: "Cakes" },
];

export default function Gallery() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Our Sweet <span className="text-gold italic">Gallery</span></h1>
          <p className="text-xl text-chocolate/60 max-w-2xl mx-auto">
            A visual feast of our favorite creations. From grand weddings to intimate birthdays.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="group relative aspect-square rounded-[32px] overflow-hidden shadow-sm hover:shadow-2xl transition-all"
            >
              <img 
                src={img.url} 
                alt={img.category} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-chocolate/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-cream">
                <span className="text-sm font-bold uppercase tracking-widest mb-2">{img.category}</span>
                <Instagram size={32} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <p className="text-2xl font-serif italic text-chocolate/60 mb-8">Want to see more? Follow us on Instagram for daily updates.</p>
          <a 
            href="#" 
            className="inline-flex items-center bg-chocolate text-cream px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-xl"
          >
            <Instagram size={24} className="mr-3" /> @chibabysdelight
          </a>
        </div>
      </div>
    </div>
  );
}
