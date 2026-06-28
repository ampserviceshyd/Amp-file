import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProductCard from './components/ProductCard';
import ExpertAssistant from './components/ExpertAssistant';
import CloudViewer from './components/CloudViewer';
import CCTVGallery from './components/CCTVGallery';
import CompletedSites from './components/CompletedSites';
import { PRODUCTS, CONTACT_INFO } from './constants';
import { Product, CartItem, Category } from './types';

type MetaCategory = 'Surveillance' | 'Safety' | 'Services' | 'All';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCloudOpen, setIsCloudOpen] = useState(false);
  const [selectedMeta, setSelectedMeta] = useState<MetaCategory>('All');
  const [selectedSubCategory, setSelectedSubCategory] = useState<Category | 'All'>('All');
  const [mounted, setMounted] = useState(false);
  
  // UPI Checkout State Managers
  const [cartStep, setCartStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  const [copied, setCopied] = useState(false);
  const [transactionId, setTransactionId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [verificationError, setVerificationError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [generatedOrderId, setGeneratedOrderId] = useState('');
  const [activeTab, setActiveTab] = useState<'home' | 'completed-sites'>('home');

  // High-fidelity layout simulation optimization mode
  const [viewMode, setViewMode] = useState<'laptop' | 'mobile' | 'large'>('laptop');

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCopyUPI = () => {
    navigator.clipboard.writeText('ampservices2010@oksbi');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleVerifyCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim()) {
      setVerificationError('Please enter your full name for deployment records.');
      return;
    }
    if (!customerPhone.trim() || customerPhone.trim().length < 10) {
      setVerificationError('Please enter a valid 10-digit mobile number for coordination.');
      return;
    }
    const txPattern = /^[0-9]{12}$/;
    if (!transactionId.trim() || !txPattern.test(transactionId.trim())) {
      setVerificationError('Required: Enter the valid 12-digit UPI UTR / Ref Number from your app.');
      return;
    }

    setVerificationError('');
    setIsVerifying(true);

    // Simulate high-fidelity secure ledger synchronization
    setTimeout(() => {
      setIsVerifying(false);
      const randomId = `AMP-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
      setGeneratedOrderId(randomId);
      setCartStep('success');
    }, 2200);
  };

  const metaMapping: Record<Category, MetaCategory> = {
    'CCTV': 'Surveillance',
    'DVR/NVR': 'Surveillance',
    'Fire Alarm': 'Safety',
    'Biometrics': 'Safety',
    'Video Door Phone': 'Safety',
    'Installation': 'Services'
  };

  const hardwareProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter(p => !p.isService && (
      // When searching, bypass categories to search globally so the user can "find anything" immediately
      (query !== '' || (
        (selectedMeta === 'All' || metaMapping[p.category] === selectedMeta) &&
        (selectedSubCategory === 'All' || p.category === selectedSubCategory)
      )) &&
      (
        p.name.toLowerCase().includes(query) || 
        p.brand.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      )
    ));
  }, [searchQuery, selectedMeta, selectedSubCategory]);

  const servicePacks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter(p => p.isService && (
      p.name.toLowerCase().includes(query) || 
      p.description.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.brand.toLowerCase().includes(query)
    ));
  }, [searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  // Dynamic layout class mappings for simulated/optimized responsive view modes
  const containerWidthClass = viewMode === 'mobile'
    ? 'w-full px-4'
    : viewMode === 'large'
    ? 'max-w-[1550px] mx-auto px-6 w-full'
    : 'max-w-7xl mx-auto px-4 w-full';

  const heroFlexClass = viewMode === 'mobile'
    ? 'flex flex-col py-10 gap-8 text-center'
    : 'flex flex-col md:flex-row items-center gap-12 py-16 md:py-24';

  const gridPillarsClass = viewMode === 'mobile'
    ? 'grid grid-cols-1 gap-6'
    : 'grid grid-cols-1 md:grid-cols-3 gap-10';

  const gridServicesClass = viewMode === 'mobile'
    ? 'grid grid-cols-1 gap-6'
    : viewMode === 'large'
    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8'
    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8';

  const gridHardwareClass = viewMode === 'mobile'
    ? 'grid grid-cols-1 gap-6'
    : viewMode === 'large'
    ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10'
    : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10';

  const shopLayoutClass = viewMode === 'mobile'
    ? 'flex flex-col gap-8'
    : 'flex flex-col md:flex-row gap-16';

  const outerWrapperClass = viewMode === 'mobile'
    ? 'max-w-[450px] mx-auto bg-white border-x border-zinc-800 shadow-[0_0_80px_rgba(0,0,0,0.5)] min-h-screen flex flex-col text-sm relative'
    : 'min-h-screen flex flex-col bg-gray-50';

  return (
    <div className={`${outerWrapperClass} transition-opacity duration-1000 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* SCREEN OPTIMIZER TERMINAL CONTROL BAR */}
      <div className="bg-[#0b0e14] border-b border-orange-500/20 text-zinc-300 px-4 py-2 flex flex-col sm:flex-row justify-between items-center gap-3 z-[60] select-none">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></div>
          <span className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase font-black">AMP DISPLAY OPTIMIZATION ENGINE</span>
        </div>
        <div className="flex items-center gap-1 bg-black/40 p-0.5 rounded-xl border border-zinc-800">
          <button 
            onClick={() => setViewMode('mobile')}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              viewMode === 'mobile' 
                ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/10 scale-105' 
                : 'hover:text-white text-zinc-400 hover:bg-white/5'
            }`}
          >
            <i className="fas fa-mobile-alt"></i> Mobile
          </button>
          <button 
            onClick={() => setViewMode('laptop')}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              viewMode === 'laptop' 
                ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/10 scale-105' 
                : 'hover:text-white text-zinc-400 hover:bg-white/5'
            }`}
          >
            <i className="fas fa-laptop"></i> Laptop/Desktop
          </button>
          <button 
            onClick={() => setViewMode('large')}
            className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5 ${
              viewMode === 'large' 
                ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/10 scale-105' 
                : 'hover:text-white text-zinc-400 hover:bg-white/5'
            }`}
          >
            <i className="fas fa-desktop"></i> Large Screen
          </button>
        </div>
      </div>

      <Navbar 
        searchQuery={searchQuery}
        onSearch={setSearchQuery} 
        cartCount={cart.reduce((s, i) => s + i.quantity, 0)} 
        onOpenCart={() => { setCartStep('cart'); setIsCartOpen(true); }}
        onOpenCloud={() => setIsCloudOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {activeTab === 'home' ? (
        <>
          {/* Hero Section */}
          <section className="bg-black text-white overflow-hidden relative border-b border-orange-500/30">
        <div className={`${containerWidthClass} ${heroFlexClass} relative z-10`}>
          <div className="flex-1 text-center md:text-left animate-slide-up stagger-1">
            <div className="inline-flex items-center gap-2 bg-orange-600/20 border border-orange-600/50 px-4 py-1 rounded-full mb-6 hover:scale-105 transition-transform cursor-default">
              <div className="w-3 h-3 rounded-full border border-orange-500 bg-white flex items-center justify-center">
                <div className="w-0.5 h-1.5 bg-orange-500 origin-bottom rotate-45"></div>
              </div>
              <span className="text-orange-400 text-xs font-black uppercase tracking-widest">{CONTACT_INFO.experience}</span>
            </div>
            <h1 className={`${viewMode === 'mobile' ? 'text-4xl' : 'text-5xl md:text-7xl'} font-black tracking-tighter leading-none mb-6`}>
              LEGACY OF <span className="text-orange-500 underline decoration-white/20">SECURITY.</span>
            </h1>
            <p className={`${viewMode === 'mobile' ? 'text-sm' : 'text-lg'} text-gray-400 max-w-xl mb-8 font-medium`}>
              Since 2009, AMP Technologies has been at the forefront of ELV engineering in Hyderabad. 15 years of trust, 5000+ installations, and world-class 13x7 support.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button onClick={() => {
                const element = document.getElementById('shop-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }} className="px-6 py-3 bg-white text-black text-xs font-black uppercase tracking-widest rounded-lg hover:bg-orange-500 hover:text-white transition shadow-xl hover:-translate-y-1 active:translate-y-0">Shop Inventory</button>
              <button onClick={() => {
                const element = document.getElementById('services-section');
                element?.scrollIntoView({ behavior: 'smooth' });
              }} className="px-6 py-3 bg-orange-600/10 border border-orange-600/30 text-orange-500 text-xs font-black uppercase tracking-widest rounded-lg hover:bg-orange-600 hover:text-white transition hover:-translate-y-1 active:translate-y-0">Installation</button>
            </div>
          </div>
          <div className="flex-1 w-full animate-fade-in stagger-2 relative">
            <CCTVGallery />
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] -z-0"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-600/10 rounded-full blur-[100px] -z-0"></div>
      </section>

      {/* The 3 Pillars */}
      <section className="py-20 bg-white border-b">
        <div className={containerWidthClass}>
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-4">Our Core Expertise</h2>
            <p className={`${viewMode === 'mobile' ? 'text-3xl' : 'text-4xl'} font-black tracking-tight text-gray-900 leading-none`}>Three Pillars of Safety</p>
          </div>
          
          <div className={gridPillarsClass}>
            {[
              { meta: 'Surveillance', icon: 'fas fa-video', title: 'Security Surveillance', subtitle: 'Hikvision • Dahua • CP Plus' },
              { meta: 'Safety', icon: 'fas fa-fingerprint', title: 'Life Safety & Access', subtitle: 'Apollo • ZKTeco • Honeywell' },
              { meta: 'Services', icon: 'fas fa-tools', title: 'Engineering Services', subtitle: 'Expert Setup • 13x7 Support' }
            ].map((pillar, idx) => (
              <div 
                key={pillar.meta}
                onClick={() => { 
                  if (pillar.meta === 'Services') {
                    document.getElementById('services-section')?.scrollIntoView({behavior: 'smooth'});
                  } else {
                    setSelectedMeta(pillar.meta as any); 
                    setSelectedSubCategory('All'); 
                    document.getElementById('shop-section')?.scrollIntoView({behavior: 'smooth'}); 
                  }
                }}
                className={`group cursor-pointer rounded-[40px] p-8 md:p-10 border-2 transition-all duration-700 relative overflow-hidden h-72 md:h-80 flex flex-col justify-end animate-slide-up ${
                  idx === 0 ? 'stagger-1' : idx === 1 ? 'stagger-2' : 'stagger-3'
                } ${selectedMeta === pillar.meta ? 'border-orange-500 bg-orange-50 scale-105' : 'border-gray-50 bg-gray-50 hover:border-gray-200 hover:-translate-y-2 shadow-sm'}`}
              >
                <div className="absolute top-8 right-8 text-5xl md:text-6xl text-gray-200 group-hover:text-orange-500/20 transition-all group-hover:scale-125 duration-700"><i className={pillar.icon}></i></div>
                <div className="relative z-10">
                  <h3 className="text-xl md:text-2xl font-black mb-2 group-hover:text-orange-600 transition-colors">{pillar.title}</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-6">{pillar.subtitle}</p>
                  <div className="w-12 h-1.5 bg-orange-500 rounded-full group-hover:w-24 transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEDICATED INSTALLATION SERVICES SECTION */}
      <section id="services-section" className="py-24 bg-gray-900 text-white border-y border-orange-500/20 overflow-hidden">
        <div className={containerWidthClass}>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8 animate-slide-up">
            <div className="max-w-2xl">
              <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.4em] mb-4">Professional Execution</h2>
              <p className={`${viewMode === 'mobile' ? 'text-3xl' : 'text-5xl'} font-black tracking-tighter mb-6 leading-none`}>Installation & <span className="text-orange-500">MMC Packages.</span></p>
              <p className="text-gray-400 text-xs md:text-sm font-medium leading-relaxed">Don't just buy hardware—invest in professional setup. Our certified engineers handle everything from cabling to cloud P2P configuration.</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-3xl flex items-center gap-4 hover:bg-white/10 transition-colors group cursor-pointer shrink-0">
              <div className="w-10 h-10 rounded-full border-2 border-blue-500 bg-white flex items-center justify-center relative shadow-[0_0_15px_rgba(59,130,246,0.3)] group-hover:rotate-[360deg] transition-transform duration-1000">
                <div className="w-0.5 h-3 bg-blue-500 absolute top-1 transform origin-bottom rotate-45"></div>
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full z-10"></div>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase text-orange-500 mb-1 tracking-widest">Available 13x7</p>
                <p className="text-lg md:text-xl font-black text-white">+91 {CONTACT_INFO.phone}</p>
              </div>
            </div>
          </div>

          <div className={gridServicesClass}>
            {servicePacks.map((service, i) => (
              <div key={service.id} className={`bg-black/40 border border-white/10 rounded-[40px] p-6 md:p-8 hover:border-orange-500/50 transition-all duration-500 group relative overflow-hidden animate-slide-up ${i % 3 === 0 ? 'stagger-1' : i % 3 === 1 ? 'stagger-2' : 'stagger-3'}`}>
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-orange-500/5 rounded-full blur-3xl group-hover:bg-orange-500/20 transition-all"></div>
                
                <div className="mb-8 flex justify-between items-start">
                  <div className="w-12 h-12 bg-orange-500 rounded-2xl flex items-center justify-center text-black text-xl shadow-lg shadow-orange-500/20 group-hover:rotate-12 transition-transform">
                    <i className={service.name.includes('MMC') ? 'fas fa-shield-check' : 'fas fa-tools'}></i>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-black uppercase text-gray-500 tracking-widest mb-1">Starting From</p>
                    <p className="text-2xl md:text-3xl font-black text-white">₹{service.price.toLocaleString()}</p>
                  </div>
                </div>

                <h3 className="text-lg font-black mb-4 uppercase tracking-tighter text-white">{service.name}</h3>
                <p className="text-gray-400 text-xs font-medium leading-relaxed mb-6 h-12 overflow-hidden line-clamp-3">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-[10px] md:text-[11px] font-bold text-gray-300">
                    <i className="fas fa-check-circle text-orange-500"></i> Expert Field Engineers
                  </li>
                  <li className="flex items-center gap-3 text-[10px] md:text-[11px] font-bold text-gray-300">
                    <i className="fas fa-check-circle text-orange-500"></i> {service.name.includes('MMC') ? 'Monthly Periodic Visits' : 'On-Site PVC/Cabling'}
                  </li>
                </ul>

                <button 
                  onClick={() => addToCart(service)}
                  className="w-full py-3.5 bg-orange-500 text-black font-black uppercase text-[9px] tracking-widest rounded-2xl hover:bg-white transition-all shadow-xl shadow-orange-500/10 active:scale-95 flex items-center justify-center gap-2"
                >
                  Book Service <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Hardware Shopping Part */}
      <main id="shop-section" className={`${containerWidthClass} py-24 flex-1`}>
        <div className={shopLayoutClass}>
          
          {/* Sidebar Navigation */}
          <aside className={`${viewMode === 'mobile' ? 'w-full mb-8' : 'w-full md:w-64 flex-shrink-0'} animate-fade-in stagger-1`}>
            <div className={viewMode === 'mobile' ? 'w-full' : 'sticky top-32'}>
              <h2 className="font-black text-xs uppercase tracking-widest text-gray-400 mb-6 flex items-center justify-between">
                Browse Terminal
                {(selectedMeta !== 'All' || selectedSubCategory !== 'All') && (
                  <button onClick={() => {setSelectedMeta('All'); setSelectedSubCategory('All');}} className="text-orange-500 hover:underline text-[10px]">Reset Filters</button>
                )}
              </h2>

              {/* Sidebar filter options - becomes horizontal scrolling list on mobile */}
              <div className={viewMode === 'mobile' ? "flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide whitespace-nowrap" : "space-y-3"}>
                {['All', 'CCTV', 'DVR/NVR', 'Fire Alarm', 'Video Door Phone', 'Biometrics'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedSubCategory(cat as any)}
                    className={`${viewMode === 'mobile' ? 'inline-block px-5 py-3' : 'block w-full text-left px-5 py-3.5'} rounded-2xl text-[10px] font-black uppercase tracking-[0.1em] transition-all duration-300 border ${
                      selectedSubCategory === cat 
                        ? 'bg-black text-white border-black shadow-2xl scale-105' 
                        : 'bg-white text-gray-400 hover:text-black hover:border-gray-200 shadow-sm'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {viewMode !== 'mobile' && (
                <div className="mt-16 bg-gradient-to-br from-orange-600 to-orange-400 rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
                  <div className="w-12 h-12 rounded-full border-4 border-white bg-blue-900 mb-4 flex items-center justify-center relative">
                     <div className="w-1 h-4 bg-white absolute top-1 transform origin-bottom rotate-[30deg]"></div>
                     <div className="w-2 h-2 bg-orange-400 rounded-full z-10"></div>
                  </div>
                  <h3 className="font-black text-lg mb-2 uppercase tracking-tight leading-tight">Expert Design Assistance</h3>
                  <p className="text-[10px] font-bold opacity-90 uppercase leading-relaxed mb-6 italic">Not sure what you need? Talk to our engineers for a direct site survey.</p>
                  <a href={`tel:${CONTACT_INFO.phone}`} className="block w-full py-4 bg-black text-white text-center text-[10px] font-black uppercase rounded-xl hover:bg-white hover:text-black transition tracking-[0.2em] shadow-lg">Call Engineering</a>
                </div>
              )}
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="flex-1">
            
            {/* ACTIVE GLOBAL SEARCH BAR BADGE */}
            {searchQuery.trim() !== '' && (
              <div className="mb-10 p-5 bg-orange-500/10 border border-orange-500/30 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4 animate-fade-in shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-orange-500 text-black flex items-center justify-center">
                    <i className="fas fa-search text-xs"></i>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase text-orange-500 tracking-widest leading-none mb-1">Global Search Engine Active</p>
                    <p className="text-xs text-zinc-600 font-bold">Showing all matches for &ldquo;<span className="text-black font-black">{searchQuery}</span>&rdquo; across all categories</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="px-4 py-2 bg-black text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-orange-500 hover:text-black transition-all active:scale-95 whitespace-nowrap"
                >
                  Clear Search
                </button>
              </div>
            )}

            <div className="mb-16 border-b border-gray-100 pb-10 flex flex-col sm:flex-row justify-between items-end gap-6 animate-slide-up">
              <div className="w-full">
                <div className="flex items-center gap-3 mb-4 text-[10px] font-black uppercase tracking-[0.3em]">
                  <span className="text-gray-400">{searchQuery.trim() !== '' ? 'GLOBAL SEARCH' : selectedMeta}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span>
                  <span className="text-orange-500">{searchQuery.trim() !== '' ? `"${searchQuery}"` : selectedSubCategory}</span>
                </div>
                <h1 className={`${viewMode === 'mobile' ? 'text-3xl' : 'text-5xl'} font-black text-gray-900 leading-none tracking-tighter`}>
                  Hardware <span className="text-orange-600">Inventory.</span>
                </h1>
              </div>
              <div className="px-5 py-2.5 bg-white rounded-2xl border border-gray-100 text-[9px] font-black uppercase tracking-widest text-gray-900 shadow-sm flex items-center gap-3 whitespace-nowrap">
                 <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                 {hardwareProducts.length} Hardware Items
              </div>
            </div>

            <div key={`${selectedMeta}-${selectedSubCategory}-${searchQuery}`} className={gridHardwareClass}>
              {hardwareProducts.length > 0 ? (
                hardwareProducts.map((p, idx) => (
                  <div key={p.id} className={`animate-slide-up stagger-${(idx % 4) + 1}`}>
                    <ProductCard product={p} onAddToCart={addToCart} />
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-24 bg-white rounded-[40px] border-4 border-dashed border-gray-100 flex flex-col items-center animate-fade-in">
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                    <i className="fas fa-search-minus text-gray-300 text-4xl"></i>
                  </div>
                  <h3 className="text-xl font-black text-gray-900 uppercase tracking-tighter">No Equipment Found</h3>
                  <p className="text-gray-400 text-xs font-medium mt-2 max-w-xs">We couldn't find matches for &ldquo;{searchQuery}&rdquo;. Try typing Hikvision, Dahua, CP Plus, smoke detector, or access terminal.</p>
                  <button 
                    onClick={() => setSearchQuery('')}
                    className="mt-6 px-6 py-3 bg-black text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-orange-500 hover:text-black transition-all"
                  >
                    Reset Search Box
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
        </>
      ) : (
        <CompletedSites 
          onBackToHome={() => {
            setActiveTab('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} 
          onCallInquiry={() => {
            window.location.href = `tel:${CONTACT_INFO.phone}`;
          }} 
        />
      )}

      {/* Cart, Cloud, Assistant Overlays */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] overflow-hidden animate-fade-in">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setIsCartOpen(false)}></div>
          <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col transform transition-transform duration-500 ease-out translate-x-0">
            <div className="p-10 border-b flex justify-between items-center bg-gray-50">
              <h2 className="text-3xl font-black uppercase tracking-tighter leading-none">
                {cartStep === 'cart' && <>Active<br/><span className="text-orange-600">Terminal.</span></>}
                {cartStep === 'checkout' && <>Secure<br/><span className="text-orange-600">Checkout.</span></>}
                {cartStep === 'success' && <>Order<br/><span className="text-green-600">Captured.</span></>}
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="w-12 h-12 rounded-full hover:bg-red-50 flex items-center justify-center transition group">
                <i className="fas fa-times text-gray-400 group-hover:text-red-500 text-2xl"></i>
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-10 scrollbar-hide">
              {cartStep === 'cart' && (
                cart.length === 0 ? (
                  <div className="text-center py-40 opacity-10">
                    <i className="fas fa-shopping-cart text-[120px] mb-8"></i>
                    <p className="font-black uppercase tracking-[0.4em] text-sm">Empty Buffer</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {cart.map((item, idx) => (
                      <div key={item.id} className="flex gap-8 pb-8 border-b border-gray-100 last:border-0 group animate-slide-up" style={{animationDelay: `${idx * 0.1}s`}}>
                        <div className="w-24 h-24 bg-gray-100 rounded-3xl overflow-hidden flex-shrink-0 border-2 border-transparent group-hover:border-orange-200 transition duration-500">
                           <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-center">
                          <span className="text-[9px] font-black text-orange-500 uppercase tracking-widest mb-1">{item.brand}</span>
                          <h4 className="font-black text-xs truncate uppercase tracking-tight mb-2 text-gray-900">{item.name}</h4>
                          <div className="flex items-center justify-between">
                            <span className="font-black text-xl text-gray-900">₹{item.price.toLocaleString()}</span>
                            <button onClick={() => removeFromCart(item.id)} className="text-gray-300 hover:text-red-600 transition p-2">
                              <i className="fas fa-trash-alt text-[12px]"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              )}

              {cartStep === 'checkout' && (
                <div className="animate-fade-in space-y-6">
                  {/* UPI Details Box */}
                  <div className="bg-orange-500/10 border border-orange-500/30 rounded-[24px] p-5 flex items-center justify-between gap-3 shadow-sm">
                    <div>
                      <p className="text-[9px] font-black uppercase text-orange-500 tracking-wider mb-1">Official UPI Address</p>
                      <p className="font-mono text-sm font-black text-black">ampservices2010@oksbi</p>
                    </div>
                    <button 
                      onClick={handleCopyUPI} 
                      className="px-4 py-2.5 bg-black text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-orange-500 hover:text-black transition flex items-center gap-1.5 shrink-0 active:scale-95 shadow-md"
                    >
                      {copied ? (
                        <>
                          <i className="fas fa-check text-green-400"></i> Copied
                        </>
                      ) : (
                        <>
                          <i className="fas fa-copy"></i> Copy UPI
                        </>
                      )}
                    </button>
                  </div>

                  {/* Generated Dynamic QR Code */}
                  <div className="flex flex-col items-center justify-center bg-zinc-950 p-6 rounded-[32px] border border-zinc-800 shadow-xl text-white text-center">
                    <div className="bg-white p-4 rounded-2xl mb-4 shadow-2xl relative group">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(`upi://pay?pa=ampservices2010@oksbi&pn=AMP%20Technologies&am=${totalAmount}&cu=INR&tn=AMP%20Order`)}`}
                        alt="UPI Payment QR Code" 
                        className="w-40 h-40 object-contain"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none">
                        <i className="fas fa-qrcode text-black text-2xl"></i>
                      </div>
                    </div>
                    <p className="text-[9px] font-black text-orange-400 uppercase tracking-[0.2em] mb-1.5 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-ping"></span>
                      Scan with any UPI App
                    </p>
                    <p className="text-2xl font-black text-white">₹{totalAmount.toLocaleString()}</p>
                  </div>

                  {/* User Verification Form */}
                  <form onSubmit={handleVerifyCheckout} className="space-y-4">
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">Your Full Name *</label>
                      <input 
                        type="text" 
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Quddus Ahmed"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:outline-none transition-all placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">Contact Mobile Number *</label>
                      <input 
                        type="tel" 
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="e.g., 9876543210"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs font-bold text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:outline-none transition-all placeholder-gray-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[9px] font-black uppercase tracking-wider text-gray-500 mb-1">12-Digit UPI Transaction ID / Ref / UTR *</label>
                      <input 
                        type="text" 
                        required
                        maxLength={12}
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value.replace(/[^0-9]/g, ''))}
                        placeholder="Enter the 12-digit Ref/UTR number"
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs font-mono tracking-wider font-bold text-gray-900 focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:outline-none transition-all placeholder-gray-400"
                      />
                    </div>

                    {verificationError && (
                      <p className="text-red-500 text-[10px] font-bold bg-red-50 p-3 rounded-xl border border-red-100 flex items-center gap-2">
                        <i className="fas fa-exclamation-circle text-xs"></i> {verificationError}
                      </p>
                    )}
                    
                    <div className="pt-2 flex gap-4">
                      <button 
                        type="button" 
                        onClick={() => setCartStep('cart')}
                        className="flex-1 py-4 bg-gray-100 hover:bg-gray-200 text-gray-800 text-[10px] font-black uppercase tracking-widest rounded-2xl transition"
                      >
                        Back
                      </button>
                      <button 
                        type="submit" 
                        disabled={isVerifying}
                        className="flex-1 py-4 bg-black hover:bg-orange-600 disabled:bg-gray-400 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl transition flex items-center justify-center gap-2 shadow-lg"
                      >
                        {isVerifying ? (
                          <>
                            <i className="fas fa-spinner animate-spin"></i> Synchronizing...
                          </>
                        ) : (
                          <>
                            Submit Order <i className="fas fa-shield-check"></i>
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {cartStep === 'success' && (
                <div className="text-center py-6 flex flex-col items-center animate-fade-in">
                  <div className="w-16 h-16 bg-green-500 text-black rounded-full flex items-center justify-center mb-5 shadow-xl shadow-green-500/20 animate-bounce">
                    <i className="fas fa-check text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-black uppercase tracking-tight text-gray-900 mb-1">Receipt Verified</h3>
                  <p className="text-[9px] font-black uppercase tracking-widest text-orange-500 mb-6">Payment Registered securely</p>
                  
                  <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 w-full text-left space-y-3 mb-6">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-gray-400 font-bold uppercase text-[9px]">ORDER ID</span>
                      <span className="font-mono font-black text-black">{generatedOrderId}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-t border-gray-200/50 pt-2">
                      <span className="text-gray-400 font-bold uppercase text-[9px]">UTR/REF NO</span>
                      <span className="font-mono font-black text-black">{transactionId}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-t border-gray-200/50 pt-2">
                      <span className="text-gray-400 font-bold uppercase text-[9px]">CUSTOMER</span>
                      <span className="font-black text-black uppercase">{customerName}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-t border-gray-200/50 pt-2">
                      <span className="text-gray-400 font-bold uppercase text-[9px]">TOTAL PAID</span>
                      <span className="font-black text-orange-600 text-sm">₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="p-4 bg-orange-500/5 border border-orange-500/20 rounded-2xl text-left text-xs text-zinc-600 font-medium space-y-1.5 mb-6">
                    <p className="font-bold text-black flex items-center gap-1.5"><i className="fas fa-info-circle text-orange-500"></i> What happens next?</p>
                    <p>Our expert support desk has logged this transaction. An ELV deployment engineer will call you at <strong className="text-black">{customerPhone}</strong> within 2 hours to coordinate delivery and expert setup.</p>
                  </div>

                  <button 
                    onClick={() => {
                      setCart([]);
                      setIsCartOpen(false);
                      setCartStep('cart');
                      setTransactionId('');
                      setCustomerName('');
                      setCustomerPhone('');
                    }}
                    className="w-full py-4 bg-black hover:bg-orange-600 text-white text-[10px] font-black uppercase tracking-widest rounded-2xl transition shadow-lg active:scale-95"
                  >
                    Clear Terminal & Close
                  </button>
                </div>
              )}
            </div>

            {cartStep === 'cart' && (
              <div className="p-10 border-t bg-gray-50">
                <div className="flex justify-between items-center mb-10">
                  <span className="text-gray-400 font-black uppercase tracking-widest text-[11px]">Total Payable</span>
                  <span className="text-4xl font-black text-orange-600">₹{totalAmount.toLocaleString()}</span>
                </div>
                <button 
                  disabled={cart.length === 0}
                  onClick={() => setCartStep('checkout')}
                  className="w-full py-6 bg-black text-white rounded-3xl font-black uppercase tracking-[0.3em] shadow-3xl shadow-gray-400 hover:bg-orange-600 disabled:bg-gray-200 disabled:shadow-none transition-all active:scale-95 flex items-center justify-center gap-6"
                >
                  Execute Order <i className="fas fa-arrow-right"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {isCloudOpen && <CloudViewer onClose={() => setIsCloudOpen(false)} />}
      <ExpertAssistant />

      <footer className="bg-black text-white pt-24 pb-16 px-6 border-t border-orange-500/20 w-full overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-20 mb-16 md:mb-32">
            <div className="col-span-1 md:col-span-2">
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6 mb-8 group text-center sm:text-left">
                <div className="bg-orange-500 p-4 rounded-2xl shadow-xl shadow-orange-500/20 group-hover:scale-110 transition-transform shrink-0"><i className="fas fa-shield-halved text-black text-4xl"></i></div>
                <div className="min-w-0">
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tighter leading-tight sm:leading-none break-words">AMP TECHNOLOGIES.</h2>
                  <p className="text-[10px] sm:text-[11px] font-black text-orange-500 uppercase tracking-[0.3em] sm:tracking-[0.4em] mt-3">Established 2009 | Hyderabad</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
