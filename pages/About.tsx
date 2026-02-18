
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Leaf, Clock, Award } from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: <Heart className="text-[#A37B5C]" />,
      title: "Made with Love",
      desc: "Every item is crafted with passion and attention to detail by our master bakers."
    },
    {
      icon: <Leaf className="text-[#A37B5C]" />,
      title: "Natural Ingredients",
      desc: "We source only organic, non-GMO ingredients from local sustainable farms."
    },
    {
      icon: <Clock className="text-[#A37B5C]" />,
      title: "Baked Fresh Daily",
      desc: "Our ovens start before dawn to ensure your morning treats are oven-fresh."
    },
    {
      icon: <Award className="text-[#A37B5C]" />,
      title: "Award Winning",
      desc: "Voted city's best bakery for five consecutive years since 2019."
    }
  ];

  return (
    <div className="pt-24 bg-[#FDF8F3]">
      {/* Hero Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#A37B5C] font-bold tracking-widest uppercase text-sm mb-4 block">Our Story</span>
            <h1 className="text-4xl md:text-6xl font-bold text-[#2D1B14] serif mb-8 leading-tight">
              Flour, Water, <br /> Salt & <span className="text-[#A37B5C] italic">Passion.</span>
            </h1>
            <div className="space-y-6 text-gray-600 leading-relaxed">
              <p>
                Founded in 1995 in a small corner shop, Crumb & Co. began with a simple mission: to bring the authentic taste of artisan European baking to our local community.
              </p>
              <p>
                What started as a one-man operation has grown into a beloved city institution. While our team has expanded, our commitment to traditional sourdough fermentation and handcrafted pastry layering remains unchanged.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=1200"
                alt="Baker at work"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-[#2D1B14] p-12 rounded-[2.5rem] hidden md:block">
              <span className="text-white text-5xl font-bold serif mb-2 block">28+</span>
              <span className="text-[#E8C4B8] font-bold uppercase tracking-widest text-xs">Years of Baking Excellence</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-24 bg-[#F9F1EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold serif text-[#2D1B14] mb-6">Our Mission</h2>
            <p className="text-xl text-gray-500 italic">
              "To create moments of joy through the simple pleasure of perfectly baked artisan goods, while supporting our local community and environment."
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-10 rounded-[2.5rem] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-[#FDF8F3] rounded-2xl flex items-center justify-center mb-6">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold text-[#2D1B14] mb-4">{f.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Team Preview */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 flex gap-4">
            <div className="w-1/2 pt-12">
               <img src="https://images.unsplash.com/photo-1583338917451-face2751d8d5?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-[400px] w-full object-cover" alt="Baker 1" />
            </div>
            <div className="w-1/2">
               <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=600" className="rounded-3xl h-[400px] w-full object-cover" alt="Baker 2" />
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl font-bold serif text-[#2D1B14] mb-6">Meet the Masters</h2>
            <p className="text-gray-600 mb-8">
              Our team consists of dedicated artisans from around the globe, each bringing their unique heritage and techniques to our kitchen. Together, we blend tradition with innovation to create something truly special.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3 text-[#2D1B14] font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-[#A37B5C]" />
                <span>Executive Pastry Chef: Elena Rodriguez</span>
              </li>
              <li className="flex items-center space-x-3 text-[#2D1B14] font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-[#A37B5C]" />
                <span>Head Sourdough Baker: Thomas Muller</span>
              </li>
              <li className="flex items-center space-x-3 text-[#2D1B14] font-bold">
                <div className="w-1.5 h-1.5 rounded-full bg-[#A37B5C]" />
                <span>Cake Designer: Julianna Wu</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
