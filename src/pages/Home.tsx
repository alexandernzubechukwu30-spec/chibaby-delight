import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock, Heart, Truck, Instagram } from 'lucide-react';

const featuredProducts = [
  {
    id: 1,
    name: "Signature Velvet Cake",
    description: "Rich, velvety cocoa layers with smooth cream cheese frosting.",
    price: "From $45",
    image: "https://images.unsplash.com/photo-1586985289688-ca3cf47d3e6e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    name: "Gourmet Cupcake Box",
    description: "A curated selection of our 6 most popular flavors.",
    price: "$24",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    name: "Artisan Pastry Platter",
    description: "Flaky croissants, danishes, and pain au chocolat.",
    price: "$35",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800",
  },
];

const trustPoints = [
  {
    icon: <Clock className="text-gold" />,
    title: "Freshly Baked Daily",
    desc: "Every order is prepared fresh in our kitchen using premium local ingredients."
  },
  {
    icon: <Heart className="text-gold" />,
    title: "Premium Ingredients",
    desc: "We use only the finest Belgian chocolate, organic flour, and real butter."
  },
  {
    icon: <Star className="text-gold" />,
    title: "Custom Designs",
    desc: "From birthdays to weddings, we bring your dream cake vision to life."
  },
  {
    icon: <Truck className="text-gold" />,
    title: "Reliable Delivery",
    desc: "Safe and timely delivery for all your special events and celebrations."
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Birthday Celebration",
    text: "The custom cake for my daughter's 5th birthday was absolutely stunning and tasted even better than it looked!",
    rating: 5
  },
  {
    name: "Michael Chen",
    role: "Wedding Client",
    text: "Chibaby's Delight made our wedding cake dreams come true. Professional service and exquisite attention to detail.",
    rating: 5
  },
  {
    name: "Emily Davis",
    role: "Corporate Event",
    text: "Our team loved the dessert boxes. The presentation was top-notch and every single pastry was delicious.",
    rating: 5
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1920" 
            alt="Hero Pastry" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-chocolate/40 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-cream">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Delicious Moments Start With <span className="text-gold italic">Chibaby’s Delight</span>
            </h1>
            <p className="text-xl md:text-2xl mb-10 text-cream/90 font-light">
              Premium handcrafted pastries and custom cakes made with love and the finest ingredients.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/menu" 
                className="bg-gold text-chocolate px-8 py-4 rounded-full font-bold text-lg hover:bg-gold/90 transition-all shadow-xl hover:shadow-2xl text-center"
              >
                Order Now
              </Link>
              <Link 
                to="/custom-cakes" 
                className="bg-cream/10 backdrop-blur-md border-2 border-cream text-cream px-8 py-4 rounded-full font-bold text-lg hover:bg-cream hover:text-chocolate transition-all text-center"
              >
                Book a Custom Cake
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Signature Creations</h2>
            <p className="text-chocolate/60 text-lg max-w-2xl mx-auto">
              Handpicked favorites that our customers can't get enough of.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-soft-pink/30"
              >
                <div className="h-72 overflow-hidden relative">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-gold text-chocolate font-bold px-4 py-1 rounded-full text-sm">
                    {product.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-3">{product.name}</h3>
                  <p className="text-chocolate/70 mb-6 line-clamp-2">{product.description}</p>
                  <Link 
                    to="/order" 
                    className="flex items-center text-gold font-bold hover:translate-x-2 transition-transform"
                  >
                    Order Now <ArrowRight size={18} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-soft-pink/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Why Customers Love <br />
                <span className="text-gold">Chibaby’s Delight</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {trustPoints.map((point, index) => (
                  <div key={index} className="space-y-3">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                      {point.icon}
                    </div>
                    <h4 className="text-xl font-bold">{point.title}</h4>
                    <p className="text-chocolate/60 leading-relaxed">{point.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1000" 
                alt="Baking Process" 
                className="rounded-[40px] shadow-2xl"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl hidden md:block">
                <p className="text-4xl font-serif font-bold text-gold mb-1">10k+</p>
                <p className="text-chocolate/60 font-medium">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Cake CTA */}
      <section className="py-24 bg-chocolate text-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800" 
            alt="Cake Pattern" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">Dreaming of a Custom Cake?</h2>
            <p className="text-xl text-cream/70 mb-10 leading-relaxed">
              Whether it's a wedding, birthday, or any milestone, we create personalized masterpieces that reflect your unique style and taste.
            </p>
            <Link 
              to="/custom-cakes" 
              className="inline-flex items-center bg-gold text-chocolate px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform shadow-2xl"
            >
              Design Your Cake <ArrowRight size={20} className="ml-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Sweet Words From Our Clients</h2>
            <p className="text-chocolate/60 text-lg">Real stories from real celebrations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-white p-10 rounded-[32px] shadow-sm border border-soft-pink/30 relative">
                <div className="flex mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#D4AF37" className="text-gold" />
                  ))}
                </div>
                <p className="text-lg italic text-chocolate/80 mb-8 leading-relaxed">"{t.text}"</p>
                <div>
                  <p className="font-bold text-xl">{t.name}</p>
                  <p className="text-gold font-medium">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl font-bold mb-2">Follow The Sweetness</h2>
              <p className="text-chocolate/60 text-lg">Get daily dessert inspiration on Instagram.</p>
            </div>
            <a 
              href="#" 
              className="flex items-center text-chocolate font-bold border-2 border-chocolate px-6 py-3 rounded-full hover:bg-chocolate hover:text-cream transition-all"
            >
              <Instagram size={20} className="mr-2" /> @chibabysdelight
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&q=80&w=600",
              "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=600"
            ].map((img, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden group relative">
                <img 
                  src={img} 
                  alt="Gallery" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-chocolate/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white" size={32} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-soft-pink">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to Sweeten Your Celebration?</h2>
          <p className="text-xl text-chocolate/70 mb-12">
            Order online now or chat with us for custom cake inquiries. We can't wait to bake something special for you.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/order" 
              className="bg-chocolate text-cream px-10 py-5 rounded-full font-bold text-lg hover:bg-chocolate/90 transition-all shadow-xl"
            >
              Order Your Cake Today
            </Link>
            <Link 
              to="/menu" 
              className="bg-white text-chocolate border-2 border-chocolate px-10 py-5 rounded-full font-bold text-lg hover:bg-chocolate hover:text-cream transition-all"
            >
              Browse Full Menu
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
