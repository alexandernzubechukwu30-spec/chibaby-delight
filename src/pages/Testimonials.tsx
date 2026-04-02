import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Birthday Celebration",
    text: "The custom cake for my daughter's 5th birthday was absolutely stunning and tasted even better than it looked! Everyone was asking where we got it.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Michael Chen",
    role: "Wedding Client",
    text: "Chibaby's Delight made our wedding cake dreams come true. Professional service and exquisite attention to detail. The tasting session was a highlight of our planning!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "Emily Davis",
    role: "Corporate Event",
    text: "Our team loved the dessert boxes. The presentation was top-notch and every single pastry was delicious. We'll definitely be ordering again for our next event.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
  },
  {
    name: "David Wilson",
    role: "Anniversary Party",
    text: "The small chops were a huge hit at our party. Fresh, flavorful, and delivered right on time. Highly recommend Chibaby's for any event catering.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  }
];

export default function Testimonials() {
  return (
    <div className="pt-32 pb-24 bg-cream min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Sweet <span className="text-gold italic">Testimonials</span></h1>
          <p className="text-xl text-chocolate/60 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our wonderful customers have to say about their Chibaby's Delight experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-12 rounded-[48px] shadow-sm border border-soft-pink/30 relative"
            >
              <Quote className="absolute top-10 right-10 text-soft-pink" size={64} />
              <div className="flex mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={20} fill="#D4AF37" className="text-gold" />
                ))}
              </div>
              <p className="text-2xl font-serif italic text-chocolate/80 mb-10 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center space-x-4">
                <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full object-cover" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-bold text-xl">{t.name}</p>
                  <p className="text-gold font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
