
import React from 'react';
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2D1B14] text-[#FDF8F3] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold serif mb-4">Crumb <span className="text-[#E8C4B8]">&</span> Co.</h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Crafting moments of sweetness with artisan ingredients and time-honored techniques since 1995.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-[#E8C4B8] transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-[#E8C4B8] transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-[#E8C4B8] transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-[#E8C4B8] transition-colors">Home</Link></li>
              <li><Link to="/shop" className="hover:text-[#E8C4B8] transition-colors">Shop All</Link></li>
              <li><Link to="/about" className="hover:text-[#E8C4B8] transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-[#E8C4B8] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Support</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><a href="#" className="hover:text-[#E8C4B8] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#E8C4B8] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#E8C4B8] transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[#E8C4B8] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-center space-x-3">
                <MapPin size={16} className="text-[#E8C4B8]" />
                <span>123 Baker St, Flour City, FC 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-[#E8C4B8]" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-[#E8C4B8]" />
                <span>hello@crumbandco.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Crumb & Co. Artisan Bakery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
