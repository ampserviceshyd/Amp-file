
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col h-full group">
      <div className="relative aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full group-hover:scale-110 transition duration-500"
        />
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.isService && (
            <span className="bg-blue-600 text-white text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest shadow-lg">
              Expert Service
            </span>
          )}
          <span className="bg-white/90 backdrop-blur-sm text-black text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-widest border border-gray-200 shadow-sm">
            {product.category}
          </span>
        </div>
      </div>
      
      <div className="mb-1">
        <span className="text-[10px] font-black text-orange-500 uppercase tracking-[0.2em]">{product.brand}</span>
      </div>
      
      <h3 className="text-sm font-black text-gray-900 line-clamp-2 mb-2 group-hover:text-orange-600 transition-colors leading-tight">
        {product.name}
      </h3>
      
      <div className="flex items-center gap-2 mb-4">
        <div className="flex text-orange-400 text-[10px]">
          {[...Array(5)].map((_, i) => (
            <i key={i} className={`fas fa-star ${i < Math.floor(product.rating) ? 'text-orange-400' : 'text-gray-200'}`}></i>
          ))}
        </div>
        <span className="text-[10px] font-bold text-blue-600">({product.reviewsCount} reviews)</span>
      </div>

      <div className="mt-auto">
        <div className="flex items-baseline gap-1 mb-4">
          <span className="text-xs font-black text-gray-400">₹</span>
          <span className="text-2xl font-black text-gray-900">{product.price.toLocaleString()}</span>
        </div>

        <button 
          onClick={() => onAddToCart(product)}
          className="w-full py-3 bg-[#ffd814] hover:bg-black hover:text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-sm transition-all active:scale-95"
        >
          Add to Order
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
