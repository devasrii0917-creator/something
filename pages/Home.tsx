
import React from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, TESTIMONIALS, CATEGORIES } from '../constants.tsx';

// Load Swiper styles via CDN or basic setup if possible
// Note: In a real vite project we'd import 'swiper/css'. Here we assume common libraries are pre-configured.

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
        {/* Placeholder for Video - Using an image background with overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1920"
            className="w-full h-full object-cover"
            alt="Bakery Interior"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium mb-6"
          >
            ESTABLISHED 1995
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold serif mb-6"
          >
            Crafted with Love, <br />
            Baked to <span className="text-[#E8C4B8] italic">Perfection</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-gray-100 mb-10 max-w-2xl mx-auto"
          >
            Experience the finest artisan breads and pastries, hand-crafted daily using traditional techniques and premium ingredients.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="/shop"
              className="bg-[#A37B5C] hover:bg-[#8B684D] text-white px-8 py-4 rounded-full font-bold flex items-center group transition-all"
            >
              Order Now <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold transition-all"
            >
              Our Story
            </Link>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white opacity-50"
        >
          <div className="w-[1px] h-12 bg-white mx-auto" />
        </motion.div>
      </section>

      {/* Scrolling Banner Strip */}
      <div className="bg-[#2D1B14] py-4 overflow-hidden relative">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="flex items-center space-x-8 mx-4">
              <span className="text-[#FDF8F3] font-bold text-sm uppercase tracking-[0.2em]">Freshly Baked Daily</span>
              <span className="text-[#A37B5C]">•</span>
              <span className="text-[#FDF8F3] font-bold text-sm uppercase tracking-[0.2em]">Artisan Ingredients</span>
              <span className="text-[#A37B5C]">•</span>
              <span className="text-[#FDF8F3] font-bold text-sm uppercase tracking-[0.2em]">Traditional Methods</span>
              <span className="text-[#A37B5C]">•</span>
            </div>
          ))}
        </div>
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 30s linear infinite;
          }
        `}</style>
      </div>

      {/* Categories Section */}
      <section className="py-24 bg-[#FDF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold serif text-[#2D1B14] mb-4">Browse by Category</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Explore our range of artisanal delights, from flaky pastries to custom celebration cakes.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.label}
                whileHover={{ scale: 1.05 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-8 rounded-[2.5rem] flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-[#E8C4B8]/20"
              >
                <span className="text-4xl mb-4">{cat.icon}</span>
                <h3 className="font-bold text-[#2D1B14]">{cat.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-[#F9F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold serif text-[#2D1B14] mb-4">Our Best Sellers</h2>
              <p className="text-gray-500">The most-loved treats chosen by our community. Try them once, love them forever.</p>
            </div>
            <Link to="/shop" className="text-[#A37B5C] font-bold flex items-center hover:underline">
              View All Products <ArrowRight size={20} className="ml-2" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2D1B14] rounded-[3rem] overflow-hidden relative flex flex-col md:flex-row items-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#A37B5C]/20 rounded-full -mr-32 -mt-32 blur-3xl" />
            <div className="p-12 md:p-20 md:w-1/2 relative z-10">
              <span className="text-[#E8C4B8] font-bold tracking-widest uppercase text-sm mb-4 block">Limited Time Offer</span>
              <h2 className="text-4xl md:text-6xl font-bold text-white serif mb-6">Get 20% OFF <br /> <span className="text-[#A37B5C]">Sweet Bundle</span></h2>
              <p className="text-gray-400 mb-10 text-lg">Subscribe to our newsletter and get exclusive access to seasonal flavors and special weekend discounts.</p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Your Email Address"
                  className="bg-white/10 border border-white/20 text-white rounded-full px-6 py-4 flex-grow focus:outline-none focus:border-[#A37B5C]"
                />
                <button className="bg-[#A37B5C] hover:bg-[#8B684D] text-white px-8 py-4 rounded-full font-bold transition-all whitespace-nowrap">
                  Get My Discount
                </button>
              </form>
            </div>
            <div className="md:w-1/2 h-64 md:h-full relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=1200"
                alt="Sweet Treats"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-[#FDF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold serif text-[#2D1B14] mb-4">What Our Clients Say</h2>
          </div>
          {/* Using a simplified grid layout instead of full Swiper for robustness in this environment */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm flex flex-col items-center text-center border border-[#E8C4B8]/10"
              >
                <div className="flex space-x-1 text-amber-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-8 leading-relaxed">"{t.content}"</p>
                <img src={t.avatar} alt={t.name} className="w-16 h-16 rounded-full mb-4 border-4 border-[#FDF8F3]" />
                <h4 className="font-bold text-[#2D1B14]">{t.name}</h4>
                <span className="text-xs text-gray-400 font-bold uppercase">{t.role}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
