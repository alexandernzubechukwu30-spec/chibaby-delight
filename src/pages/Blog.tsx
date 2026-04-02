import { motion } from 'motion/react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: "Best Cakes for Birthday Celebrations",
    excerpt: "Discover the most popular flavors and designs that will make any birthday unforgettable.",
    date: "March 15, 2024",
    author: "Chibaby",
    image: "https://images.unsplash.com/photo-1535141192574-5d4897c12636?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "How to Choose the Perfect Wedding Cake",
    excerpt: "Everything you need to know about sizing, flavors, and design for your big day.",
    date: "March 10, 2024",
    author: "Chibaby",
    image: "https://images.unsplash.com/photo-1519340333755-56e9c1d04579?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Dessert Ideas for Your Next Party",
    excerpt: "From dessert boxes to mini pastries, here's how to create the ultimate dessert table.",
    date: "March 5, 2024",
    author: "Chibaby",
    image: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">Baking <span className="text-gold italic">Blog</span></h1>
          <p className="text-xl text-chocolate/60 max-w-2xl mx-auto">
            Tips, trends, and sweet stories from our kitchen to yours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-xl transition-all border border-soft-pink/30 group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10">
                <div className="flex items-center space-x-4 text-sm text-chocolate/40 mb-4">
                  <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                  <span className="flex items-center"><User size={14} className="mr-1" /> {post.author}</span>
                </div>
                <h2 className="text-2xl font-bold mb-4 group-hover:text-gold transition-colors">{post.title}</h2>
                <p className="text-chocolate/60 mb-8 leading-relaxed">{post.excerpt}</p>
                <button className="flex items-center text-chocolate font-bold hover:translate-x-2 transition-transform">
                  Read More <ArrowRight size={18} className="ml-2" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
