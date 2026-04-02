import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, Cake, Palette, Sparkles, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const steps = [
  {
    icon: <Cake className="text-gold" size={32} />,
    title: "Choose Size & Flavor",
    desc: "Select from our range of sizes and mouthwatering flavors like Red Velvet, Vanilla Bean, or Rich Chocolate."
  },
  {
    icon: <Palette className="text-gold" size={32} />,
    title: "Share Your Vision",
    desc: "Send us your design inspiration, color palette, or theme. We love getting creative with your ideas!"
  },
  {
    icon: <Sparkles className="text-gold" size={32} />,
    title: "Review & Refine",
    desc: "We'll discuss the details, provide a quote, and make sure every element is exactly how you want it."
  },
  {
    icon: <Calendar className="text-gold" size={32} />,
    title: "Confirm & Celebrate",
    desc: "Once confirmed, we'll bake and decorate your masterpiece for your special day."
  }
];

export default function CustomCakes() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">Your Dream Cake, <br /><span className="text-gold italic">Our Masterpiece</span></h1>
            <p className="text-xl text-chocolate/70 mb-10 leading-relaxed">
              From whimsical birthday cakes to elegant wedding centerpieces, we specialize in creating custom cakes that are as unique as your celebration.
            </p>
            <div className="space-y-4 mb-10">
              {["Hand-painted details", "Custom flavor combinations", "Themed decorations", "Safe event delivery"].map((feature, i) => (
                <div key={i} className="flex items-center space-x-3 text-lg font-medium">
                  <CheckCircle2 className="text-gold" size={24} />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            <Link 
              to="/contact" 
              className="bg-chocolate text-cream px-10 py-5 rounded-full font-bold text-lg hover:bg-chocolate/90 transition-all shadow-xl inline-flex items-center"
            >
              Start Your Custom Order <ArrowRight size={20} className="ml-3" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 gap-4">
            <img 
              src="https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=600" 
              alt="Custom Cake 1" 
              className="rounded-3xl shadow-lg mt-12"
              referrerPolicy="no-referrer"
            />
            <img 
              src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600" 
              alt="Custom Cake 2" 
              className="rounded-3xl shadow-lg"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="bg-soft-pink/30 rounded-[64px] p-12 md:p-24">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-chocolate/60 text-lg">Four simple steps to your perfect celebration cake.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {steps.map((step, i) => (
              <div key={i} className="text-center space-y-6">
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-2xl font-bold">{step.title}</h3>
                <p className="text-chocolate/60 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-32 text-center">
          <h2 className="text-4xl font-bold mb-8">Ready to get started?</h2>
          <p className="text-xl text-chocolate/60 mb-12 max-w-2xl mx-auto">
            Fill out our inquiry form with your event details, and we'll get back to you within 24 hours with a personalized quote.
          </p>
          <Link 
            to="/contact" 
            className="bg-gold text-chocolate px-12 py-6 rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-2xl"
          >
            Inquire Now
          </Link>
        </div>
      </div>
    </div>
  );
}
