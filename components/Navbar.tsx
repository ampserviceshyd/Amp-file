
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { CONTACT_INFO, PRODUCTS } from '../constants';
import { Product } from '../types';

interface NavbarProps {
  searchQuery: string;
  onSearch: (query: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenCloud: () => void;
  activeTab: 'home' | 'completed-sites';
  setActiveTab: (tab: 'home' | 'completed-sites') => void;
}

const Navbar: React.FC<NavbarProps> = ({ 
  searchQuery, 
  onSearch, 
  cartCount, 
  onOpenCart, 
  onOpenCloud,
  activeTab,
  setActiveTab
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter matching products for instant preview
  const matchingProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return PRODUCTS.filter(p => 
      p.name.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query)
    ).slice(0, 5); // top 5 matches
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowDropdown(false);
    const shopSection = document.getElementById('shop-section');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#131921] text-white">
      {/* Dynamic Support Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#000000] text-[9px] font-black uppercase tracking-widest border-b border-white/5">
        <div className="flex gap-6 overflow-x-auto whitespace-nowrap scrollbar-hide">
          <span className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-blue-600 bg-white flex items-center justify-center relative">
               <div className="w-0.5 h-1.5 bg-blue-600 absolute top-0.5 transform origin-bottom rotate-45"></div>
               <div className="w-1.5 h-0.5 bg-blue-600 absolute"></div>
               <div className="w-1 h-1 bg-orange-500 rounded-full z-10"></div>
            </div>
            {CONTACT_INFO.availability}
          </span>
          <span className="flex items-center gap-2 text-gray-500">
            <i className="fas fa-award text-orange-500"></i> {CONTACT_INFO.experience}
          </span>
        </div>
        <div className="hidden sm:block text-orange-500">
          <i className="fas fa-map-marker-alt"></i> SERVING ALL HYDERABAD
        </div>
      </div>

      <div className="flex flex-wrap items-center px-6 py-4 gap-6">
        {/* Logo */}
        <div className="flex items-center cursor-pointer group" onClick={() => { setActiveTab('home'); onSearch(''); }}>
          <div className="bg-orange-500 p-2 rounded-xl mr-3 group-hover:rotate-12 transition-all shadow-lg shadow-orange-500/20">
            <i className="fas fa-shield-halved text-black text-xl"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-2xl font-black tracking-tighter leading-none">AMP</span>
            <span className="text-[10px] font-black text-orange-500 tracking-[0.2em] leading-none mt-1">TECHNOLOGIES</span>
          </div>
        </div>

        {/* Search */}
        <div ref={containerRef} className="flex flex-1 min-w-[200px] md:min-w-[400px] relative">
          <form onSubmit={handleSearchSubmit} className="w-full">
            <div className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                placeholder="Search Hikvision, Dahua, CP Plus & Services..."
                className="w-full pl-5 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-sm focus:outline-none focus:bg-white focus:text-black focus:ring-4 focus:ring-orange-500/20 transition-all text-white focus:placeholder-zinc-400"
                onChange={(e) => {
                  setActiveTab('home');
                  onSearch(e.target.value);
                  setShowDropdown(true);
                }}
                onFocus={() => {
                  setActiveTab('home');
                  setShowDropdown(true);
                }}
              />
              <button 
                type="submit"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-orange-500 transition"
              >
                <i className="fas fa-search"></i>
              </button>
            </div>
          </form>

          {/* Quick Autocomplete Search Results Dropdown */}
          {showDropdown && searchQuery.trim() !== '' && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-zinc-950 border border-orange-500/30 rounded-2xl shadow-2xl p-4 z-50 max-h-[380px] overflow-y-auto backdrop-blur-xl">
              <div className="text-[10px] font-black uppercase text-orange-400 tracking-widest mb-3 pb-2 border-b border-white/5 flex justify-between items-center">
                <span>Instant Equipment Matches</span>
                <span className="text-zinc-500 font-medium">Found {matchingProducts.length} items</span>
              </div>
              
              {matchingProducts.length > 0 ? (
                <div className="space-y-2">
                  {matchingProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => {
                        onSearch(p.name);
                        setShowDropdown(false);
                        setTimeout(() => {
                          const itemElement = document.getElementById(`product-${p.id}`);
                          if (itemElement) {
                            itemElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                            // Highlight focus animation
                            itemElement.classList.add('ring-4', 'ring-orange-500', 'scale-[1.03]');
                            setTimeout(() => {
                              itemElement.classList.remove('ring-4', 'ring-orange-500', 'scale-[1.03]');
                            }, 2500);
                          } else {
                            document.getElementById('shop-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                          }
                        }, 100);
                      }}
                      className="flex items-center gap-3.5 p-2.5 rounded-xl hover:bg-white/5 cursor-pointer transition border border-transparent hover:border-orange-500/20 group"
                    >
                      <img src={p.image} className="w-12 h-12 object-cover rounded-lg border border-zinc-800 flex-shrink-0" alt={p.name} referrerPolicy="no-referrer" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="text-[9px] font-black text-orange-500 uppercase tracking-wider">{p.brand}</span>
                          <span className="text-[8px] text-zinc-500 uppercase tracking-widest bg-zinc-900 px-1.5 py-0.5 rounded border border-white/5">{p.category}</span>
                        </div>
                        <p className="text-xs font-bold text-white truncate group-hover:text-orange-400 transition-colors">{p.name}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="text-xs font-black text-orange-400">₹{p.price.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                  <div className="pt-2 text-center border-t border-white/5">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSearchSubmit(e);
                      }}
                      className="text-[9px] font-black uppercase text-orange-400 hover:text-white transition tracking-widest"
                    >
                      View All Search Results <i className="fas fa-angle-double-right"></i>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-6 text-center text-zinc-500 text-xs">
                  <i className="fas fa-exclamation-circle text-orange-500 mb-2 block"></i>
                  No quick matches. Press Enter to perform global search.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-6">
          <button 
            onClick={onOpenCloud}
            className="flex items-center gap-3 hover:text-orange-500 transition group p-2 rounded-xl hover:bg-white/5"
          >
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-[9px] font-black text-gray-500 group-hover:text-white uppercase tracking-widest">Live View</span>
              <span className="text-xs font-black uppercase">Cloud P2P</span>
            </div>
            <i className="fas fa-cloud text-xl text-orange-500"></i>
          </button>

          <button 
            onClick={onOpenCart}
            className="relative flex items-center gap-3 hover:text-orange-500 transition group p-2 rounded-xl hover:bg-white/5"
          >
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-[9px] font-black text-gray-500 group-hover:text-white uppercase tracking-widest">My Order</span>
              <span className="text-xs font-black uppercase">Cart Terminal</span>
            </div>
            <i className="fas fa-shopping-cart text-xl"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-black text-[9px] font-black rounded-lg h-5 w-5 flex items-center justify-center border-2 border-[#131921] shadow-lg">
                {cartCount}
              </span>
            )}
          </button>

          <button 
            onClick={() => setActiveTab('completed-sites')}
            className={`flex items-center gap-2 hover:text-orange-500 transition group p-2 rounded-xl hover:bg-white/5 ${activeTab === 'completed-sites' ? 'text-orange-500' : 'text-zinc-200'}`}
          >
            <i className="fas fa-building-circle-check text-xl text-orange-500"></i>
            <span className="text-xs font-black uppercase tracking-wider">Completed Sites</span>
          </button>
        </div>
      </div>

      {/* Quick Nav Bar */}
      <div className="flex items-center gap-10 px-6 py-2 bg-[#232f3e] text-[11px] font-black uppercase tracking-widest overflow-x-auto whitespace-nowrap border-t border-white/5">
        <button 
          onClick={() => { setActiveTab('home'); }}
          className={`flex items-center gap-2 hover:text-orange-500 transition ${activeTab === 'home' ? 'text-orange-500' : 'text-zinc-200'}`}
        >
          <i className="fas fa-bolt text-orange-500"></i> New Arrivals
        </button>
        <button 
          onClick={() => { setActiveTab('home'); }}
          className="hover:text-orange-500 transition text-zinc-200"
        >
          IP Systems
        </button>
        <button 
          onClick={() => { setActiveTab('home'); }}
          className="hover:text-orange-500 transition text-zinc-200"
        >
          Analog Solutions
        </button>
        <button 
          onClick={() => { setActiveTab('home'); }}
          className="hover:text-orange-500 transition text-zinc-200"
        >
          Storage Hubs
        </button>
        <button 
          onClick={() => { setActiveTab('home'); }}
          className="hover:text-orange-500 transition text-zinc-200"
        >
          Safety Sensors
        </button>
        <button 
          onClick={() => { setActiveTab('home'); }}
          className="hover:text-orange-500 transition text-zinc-200"
        >
          Access Terminals
        </button>
        <button 
          onClick={() => setActiveTab('completed-sites')}
          className={`flex items-center gap-2 hover:text-orange-500 transition ${
            activeTab === 'completed-sites' ? 'text-orange-500 font-extrabold' : 'text-zinc-200'
          }`}
        >
          <i className="fas fa-building-circle-check text-orange-500"></i> Completed Sites
        </button>
        <button className="ml-auto text-orange-500 flex items-center gap-3">
          <div className="w-3 h-3 rounded-full border border-orange-500 bg-white flex items-center justify-center">
             <div className="w-0.5 h-1 bg-orange-500 origin-bottom rotate-45"></div>
          </div>
          Engineering Support Online
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
