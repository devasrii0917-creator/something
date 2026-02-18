
import React from 'react';
import { motion } from 'framer-motion';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.discount && (
          <div className="absolute top-4 left-4 bg-[#A37B5C] text-white text-xs font-bold px-3 py-1 rounded-full">
            -{product.discount}% OFF
          </div>
        )}
        <button className="absolute bottom-4 right-4 bg-white p-3 rounded-full shadow-lg opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#2D1B14] hover:text-white">
          <ShoppingCart size={18} />
        </button>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">{product.category}</span>
          <div className="flex items-center text-amber-500 text-xs">
            <Star size={12} fill="currentColor" />
            <span className="ml-1 font-medium">{product.rating}</span>
          </div>
        </div>
        <h3 className="text-lg font-bold text-[#2D1B14] mb-2 leading-tight group-hover:text-[#A37B5C] transition-colors">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-4 line-clamp-2 flex-grow">{product.description}</p>
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-50">
          <div className="flex items-baseline space-x-2">
            <span className="text-xl font-bold text-[#2D1B14]">${product.price.toFixed(2)}</span>
            {product.discount && (
              <span className="text-sm text-gray-400 line-through">
                ${(product.price * (1 + product.discount / 100)).toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
