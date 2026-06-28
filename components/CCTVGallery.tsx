import React, { useState, useRef, useEffect } from 'react';

interface CCTVDetail {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  image: string;
  specs: string[];
}

const CCTV_SLIDES: CCTVDetail[] = [
  {
    id: 'cctv-1',
    title: '4K Smart AI Dome Camera',
    subtitle: 'Hikvision Pro Series',
    tag: 'ULTRA HD • 360° FIELD',
    image: 'https://images.unsplash.com/photo-1563770660941-20978e870e26?auto=format&fit=crop&q=80&w=800',
    specs: [
      '8 Megapixel (3840 x 2160) Resolution',
      '24/7 Full-Time Color Imaging (ColorVu)',
      'AcuSense Deep Learning Human/Vehicle Classification',
      'Built-in Microphone for Audio Security'
    ]
  },
  {
    id: 'cctv-2',
    title: 'Long-Range Bullet CCTV',
    subtitle: 'Dahua Ultra AI Edition',
    tag: 'ACTIVE DETERRENCE',
    image: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800',
    specs: [
      'Dual Lens Panoramic 180° Integration',
      'Red & Blue Warning Lights with Audio Siren',
      'Up to 150m Night IR Matrix Range',
      'Heavy Duty IP67 Vandalproof Metal Casing'
    ]
  },
  {
    id: 'cctv-3',
    title: 'PTZ Speed Dome Camera',
    subtitle: 'CP Plus Cloud Smart PTZ',
    tag: '25x OPTICAL ZOOM • PTZ',
    image: 'https://images.unsplash.com/photo-1524143813130-977742d4f808?auto=format&fit=crop&q=80&w=800',
    specs: [
      'Rapid 360° Pan & 90° Tilt Auto-Tracking',
      'Laser-Assisted IR Night Vision up to 200m',
      'P2P Cloud Mobile Access via AMP App',
      'Auto-Patrol Preset Sequences'
    ]
  },
  {
    id: 'cctv-4',
    title: 'Enterprise Server & NVR Rack',
    subtitle: 'AMP Security Hub',
    tag: '8K STORAGE • AI ANALYTICS',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800',
    specs: [
      '64-Channel Synchronous Real-Time Recording',
      'Dual Hot-Swappable RAID Redundancy Storage',
      'Local Face Recognition & License Plate Analytics',
      '10-Gigabit Network Core Fiber Uplink'
    ]
  }
];

const CCTVGallery: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0); // 0 is original default Hero, 1-4 are high-quality CCTV images
  const [isSwiping, setIsSwiping] = useState(false);
  const startX = useRef<number>(0);
  const currentX = useRef<number>(0);
  const [dragOffset, setDragOffset] = useState<number>(0);

  // Auto-play hint animation
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHint(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  const totalSlides = CCTV_SLIDES.length + 1; // Slide 0 (Default Grid) + slides

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsSwiping(true);
    startX.current = e.touches[0].clientX;
    currentX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping) return;
    currentX.current = e.touches[0].clientX;
    const diff = currentX.current - startX.current;
    // Limit drag to keep it tight
    setDragOffset(diff);
  };

  const handleTouchEnd = () => {
    if (!isSwiping) return;
    setIsSwiping(false);
    const diff = currentX.current - startX.current;
    setDragOffset(0);

    if (diff < -60) {
      // Swipe Left (Next Slide)
      nextSlide();
    } else if (diff > 60) {
      // Swipe Right (Prev Slide)
      prevSlide();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsSwiping(true);
    startX.current = e.clientX;
    currentX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isSwiping) return;
    currentX.current = e.clientX;
    const diff = currentX.current - startX.current;
    setDragOffset(diff);
  };

  const handleMouseUp = () => {
    if (!isSwiping) return;
    setIsSwiping(false);
    const diff = currentX.current - startX.current;
    setDragOffset(0);

    if (diff < -60) {
      nextSlide();
    } else if (diff > 60) {
      prevSlide();
    }
  };

  const handleMouseLeave = () => {
    if (isSwiping) {
      setIsSwiping(false);
      setDragOffset(0);
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setShowHint(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setShowHint(false);
  };

  return (
    <div 
      id="cctv-swipe-gallery"
      className="relative w-full h-[400px] md:h-[450px] bg-zinc-950 rounded-3xl overflow-hidden border border-orange-500/20 shadow-2xl select-none cursor-grab active:cursor-grabbing"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
    >
      {/* Laser Scanline Grid HUD Effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(249,115,22,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(249,115,22,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-10"></div>
      
      {/* CCTV Camera Rec / Online Red Dot HUD */}
      <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full border border-orange-500/20 z-20 pointer-events-none">
        <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping absolute"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-red-600 relative"></span>
        <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-white">
          LIVE HIGH-Q VIEW {currentSlide > 0 ? `• CAM 0${currentSlide}` : '• GRID'}
        </span>
      </div>

      {/* Slide Container with hardware acceleration */}
      <div 
        className="w-full h-full flex transition-transform duration-500 ease-out"
        style={{
          transform: `translateX(calc(-${currentSlide * 100}% + ${dragOffset}px))`,
          transition: isSwiping ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* SLIDE 0: Default Hero Grid View */}
        <div className="w-full h-full flex-shrink-0 p-4 md:p-6 flex flex-col justify-between relative bg-black">
          {/* Subtle glow backdrops */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-600/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl"></div>
          
          <div className="grid grid-cols-2 gap-4 h-full pt-10">
            <div className="relative rounded-2xl overflow-hidden group/img h-full border border-zinc-800 shadow-md">
              <img 
                src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=400" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" 
                alt="Engineers" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3">
                <span className="text-[8px] font-black uppercase text-orange-400 bg-black/50 px-2 py-0.5 rounded border border-orange-500/30">
                  AMP Engineers
                </span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden group/img h-full border border-zinc-800 shadow-md mt-6">
              <img 
                src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=400" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                alt="CCTV Setup"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3">
                <span className="text-[8px] font-black uppercase text-orange-400 bg-black/50 px-2 py-0.5 rounded border border-orange-500/30">
                  15 Yrs Legacy
                </span>
              </div>
            </div>
          </div>

          {/* Badge & Info Overlay */}
          <div className="absolute -bottom-4 -left-4 bg-white p-4 rounded-3xl shadow-2xl flex flex-col items-center justify-center border-4 border-zinc-950 animate-pulse z-10">
            <div className="text-3xl font-black text-zinc-900 leading-none">15</div>
            <span className="text-[8px] font-black text-orange-500 uppercase tracking-widest">Years</span>
          </div>
        </div>

        {/* SLIDES 1 to N: High-Quality CCTV close ups */}
        {CCTV_SLIDES.map((slide) => (
          <div key={slide.id} className="w-full h-full flex-shrink-0 relative">
            {/* The main high-quality CCTV camera image */}
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="absolute inset-0 w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-[1.2s]" 
              referrerPolicy="no-referrer"
            />
            {/* Dark glassmorphism overlay on the bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/30"></div>

            {/* Spec overlay content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 flex flex-col justify-end z-20 text-white">
              <span className="inline-block w-fit bg-orange-600/90 text-black text-[9px] font-mono px-3 py-1 rounded-full font-black uppercase tracking-[0.2em] mb-2 shadow-lg border border-orange-400/30">
                {slide.tag}
              </span>
              
              <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-none uppercase text-white mb-1">
                {slide.title}
              </h2>
              
              <p className="text-xs font-bold text-orange-400 uppercase tracking-widest mb-4">
                {slide.subtitle}
              </p>

              {/* Specs bullet points with check icon */}
              <ul className="space-y-1.5 border-t border-white/10 pt-4 max-w-lg">
                {slide.specs.map((spec, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-[10px] md:text-xs font-medium text-zinc-300">
                    <span className="text-orange-500 mt-0.5"><i className="fas fa-check-double text-[10px]"></i></span>
                    <span className="leading-tight">{spec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Drag Hint Overlay Indicator (Only visible initially, and prompts a swipe left) */}
      {(showHint || currentSlide === 0) && (
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 z-20 pointer-events-none animate-bounce">
          <div className="bg-orange-500 text-black p-3 rounded-full shadow-2xl flex items-center justify-center border border-white/20">
            <i className="fas fa-arrow-left text-sm"></i>
          </div>
          <span className="text-[9px] font-black uppercase text-orange-400 bg-black/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-orange-500/40 tracking-[0.15em] shadow-xl">
            Swipe Left
          </span>
        </div>
      )}

      {/* Swipe Navigation Arrow Buttons (For perfect desktop accessibility) */}
      <button 
        onClick={(e) => { e.stopPropagation(); prevSlide(); }} 
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-orange-500/50 flex items-center justify-center text-white transition hover:scale-110 active:scale-95 z-20"
        aria-label="Previous Slide"
      >
        <i className="fas fa-chevron-left text-sm text-zinc-400 hover:text-orange-500 transition-colors"></i>
      </button>
      
      <button 
        onClick={(e) => { e.stopPropagation(); nextSlide(); }} 
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/10 hover:border-orange-500/50 flex items-center justify-center text-white transition hover:scale-110 active:scale-95 z-20"
        aria-label="Next Slide"
      >
        <i className="fas fa-chevron-right text-sm text-zinc-400 hover:text-orange-500 transition-colors"></i>
      </button>

      {/* Pagination Dot HUD Indicators */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 z-20 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/5">
        {[...Array(totalSlides)].map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrentSlide(i); }}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSlide === i 
                ? 'bg-orange-500 w-5' 
                : 'bg-zinc-600 hover:bg-zinc-400'
            }`}
            aria-label={`Go to slide ${i}`}
          />
        ))}
      </div>
    </div>
  );
};

export default CCTVGallery;
