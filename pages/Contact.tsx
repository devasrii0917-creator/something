
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for your message! We'll get back to you within 24 hours.");
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="pt-24 bg-[#FDF8F3] pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center py-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-[#2D1B14] serif mb-4"
          >
            Get in Touch
          </motion.h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            Have a special order request or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#2D1B14] text-white p-12 rounded-[3rem] shadow-xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-[#A37B5C]/20 rounded-full -mr-16 -mt-16 blur-2xl" />
               <h3 className="text-2xl font-bold serif mb-10 relative z-10">Contact Information</h3>
               
               <div className="space-y-8 relative z-10">
                 <div className="flex items-start space-x-4">
                   <div className="p-3 bg-white/10 rounded-2xl">
                     <MapPin className="text-[#E8C4B8]" size={24} />
                   </div>
                   <div>
                     <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Visit Us</p>
                     <p className="text-lg">123 Baker St, Flour City, FC 12345</p>
                   </div>
                 </div>

                 <div className="flex items-start space-x-4">
                   <div className="p-3 bg-white/10 rounded-2xl">
                     <Phone className="text-[#E8C4B8]" size={24} />
                   </div>
                   <div>
                     <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Call Us</p>
                     <p className="text-lg">+1 (555) 123-4567</p>
                   </div>
                 </div>

                 <div className="flex items-start space-x-4">
                   <div className="p-3 bg-white/10 rounded-2xl">
                     <Mail className="text-[#E8C4B8]" size={24} />
                   </div>
                   <div>
                     <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Email Us</p>
                     <p className="text-lg">hello@crumbandco.com</p>
                   </div>
                 </div>

                 <div className="flex items-start space-x-4">
                   <div className="p-3 bg-white/10 rounded-2xl">
                     <Clock className="text-[#E8C4B8]" size={24} />
                   </div>
                   <div>
                     <p className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-1">Opening Hours</p>
                     <div className="text-sm space-y-1">
                        <p>Mon - Fri: 07:00 AM - 07:00 PM</p>
                        <p>Sat - Sun: 08:00 AM - 05:00 PM</p>
                     </div>
                   </div>
                 </div>
               </div>
            </div>

            {/* Social Links */}
            <div className="bg-white p-8 rounded-[2rem] shadow-sm flex justify-center space-x-6">
               {['Instagram', 'Facebook', 'Twitter', 'LinkedIn'].map((platform) => (
                 <a key={platform} href="#" className="text-gray-400 hover:text-[#A37B5C] font-bold text-sm uppercase tracking-widest transition-colors">
                   {platform}
                 </a>
               ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-[#E8C4B8]/10">
              <h3 className="text-2xl font-bold text-[#2D1B14] mb-8">Send us a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Full Name</label>
                    <input
                      required
                      type="text"
                      className="w-full bg-[#FDF8F3] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#A37B5C]/20 transition-all"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Email Address</label>
                    <input
                      required
                      type="email"
                      className="w-full bg-[#FDF8F3] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#A37B5C]/20 transition-all"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Subject</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-[#FDF8F3] border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-[#A37B5C]/20 transition-all"
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Message</label>
                  <textarea
                    required
                    rows={6}
                    className="w-full bg-[#FDF8F3] border-none rounded-3xl px-6 py-4 focus:ring-2 focus:ring-[#A37B5C]/20 transition-all resize-none"
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#A37B5C] hover:bg-[#8B684D] text-white font-bold py-5 rounded-3xl flex items-center justify-center space-x-2 transition-all group"
                >
                  <span>Send Message</span>
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-24 h-[400px] bg-gray-200 rounded-[3rem] overflow-hidden grayscale contrast-125">
           <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1600" 
            className="w-full h-full object-cover" 
            alt="Map location" 
          />
        </div>
      </div>
    </div>
  );
};

export default Contact;
