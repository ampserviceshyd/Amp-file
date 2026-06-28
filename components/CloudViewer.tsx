import React, { useState, useEffect } from 'react';

interface CloudViewerProps {
  onClose: () => void;
}

const CloudViewer: React.FC<CloudViewerProps> = ({ onClose }) => {
  const [platform, setPlatform] = useState<'hik' | 'dmss' | 'gcmob'>('hik');
  const [activeFeeds, setActiveFeeds] = useState<number[]>([]);

  useEffect(() => {
    // Simulate staggered feed loading
    const timer = setInterval(() => {
      setActiveFeeds(prev => {
        if (prev.length >= 6) return prev;
        return [...prev, prev.length];
      });
    }, 400);
    return () => clearInterval(timer);
  }, []);

  const platforms = {
    hik: { name: 'Hik-Connect', color: 'bg-[#d71920]', text: 'Hikvision Secure P2P' },
    dmss: { name: 'DMSS', color: 'bg-[#004a99]', text: 'Dahua Security Cloud' },
    gcmob: { name: 'GCmob', color: 'bg-[#f39200]', text: 'CP Plus Remote View' }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-[#0f0f0f] w-full max-w-6xl h-[85vh] rounded-xl overflow-hidden flex flex-col border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] scanline-effect relative">
        <div className="absolute inset-0 bg-green-500/5 pointer-events-none opacity-20"></div>
        
        {/* Header */}
        <div className="p-4 flex flex-wrap justify-between items-center border-b border-white/5 bg-gradient-to-r from-[#1a1a1a] to-black z-20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center animate-pulse">
                <i className="fas fa-satellite text-black text-sm"></i>
              </div>
              <div>
                <h2 className="text-lg font-black text-white leading-none">AMP UNIFIED CLOUD</h2>
                <p className="text-[9px] text-gray-500 uppercase tracking-widest mt-1 font-mono">REMOTE_SECURE_LINK::UP</p>
              </div>
            </div>
            
            <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
              {Object.entries(platforms).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setPlatform(key as any)}
                  className={`px-4 py-1.5 rounded-md text-[10px] font-black uppercase transition-all duration-300 ${
                    platform === key 
                      ? `${value.color} text-white shadow-lg scale-105` 
                      : 'text-gray-500 hover:text-white'
                  }`}
                >
                  {value.name}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col text-right font-mono">
              <span className="text-[10px] text-green-400 font-bold uppercase animate-pulse">STATUS_OK</span>
              <span className="text-[10px] text-gray-500">GATEWAY_HYD_02</span>
            </div>
            <button 
              onClick={onClose} 
              className="w-10 h-10 rounded-full bg-white/5 hover:bg-red-600 transition flex items-center justify-center active:scale-90"
            >
              <i className="fas fa-times"></i>
            </button>
          </div>
        </div>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden z-20">
          {/* Sidebar */}
          <div className="w-full md:w-64 bg-[#0a0a0a] border-r border-white/5 p-4 flex flex-col animate-fade-in">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-400 text-[10px] uppercase font-black tracking-widest font-mono">NODE_LIST</h3>
                <i className="fas fa-plus text-[10px] text-orange-400 cursor-pointer hover:rotate-90 transition-transform"></i>
              </div>
              <div className="space-y-1">
                {[
                  { name: 'Front Entrance', status: 'online', ip: '192.168.1.101' },
                  { name: 'Server Room', status: 'online', ip: '192.168.1.102' },
                  { name: 'Warehouse-1', status: 'online', ip: '192.168.1.103' },
                  { name: 'Main Lobby', status: 'online', ip: '192.168.1.104' },
                  { name: 'Loading Bay', status: 'offline', ip: '192.168.1.105' }
                ].map((cam, i) => (
                  <div key={i} className={`flex items-center gap-3 p-2 rounded-lg transition group cursor-pointer animate-slide-up ${cam.status === 'offline' ? 'opacity-40 grayscale' : 'hover:bg-white/5'}`} style={{animationDelay: `${i * 0.1}s`}}>
                    <div className={`w-1.5 h-1.5 rounded-full ${cam.status === 'online' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse' : 'bg-red-500'}`}></div>
                    <div className="flex-1 overflow-hidden">
                      <p className="text-xs text-gray-300 font-bold truncate group-hover:text-orange-400 transition-colors">{cam.name}</p>
                      <p className="text-[9px] text-gray-500 font-mono tracking-tighter">{cam.ip}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-auto pt-4 border-t border-white/5 font-mono">
              <div className="bg-orange-400/5 border border-orange-400/20 rounded-xl p-3 hover:bg-orange-400/10 transition-colors">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-black text-orange-400 uppercase">SYS_LOG_SECURE</span>
                </div>
                <p className="text-[9px] text-gray-500 leading-tight">Handshake protocol established with 256-bit AES encryption.</p>
              </div>
            </div>
          </div>

          {/* Main Monitor */}
          <div className="flex-1 bg-black p-2 md:p-4 overflow-y-auto scrollbar-hide">
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
               {[...Array(6)].map((_, i) => (
                  <div key={i} className={`group relative aspect-video bg-[#0d0d0d] rounded-lg border border-white/5 overflow-hidden transition-all duration-700 ${activeFeeds.includes(i) ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
                    {activeFeeds.includes(i) ? (
                      <img 
                        src={`https://images.unsplash.com/photo-${1500000000000 + (i*10000000)}?auto=format&fit=crop&q=80&w=640&h=360`} 
                        alt="Live feed"
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-1000 grayscale group-hover:grayscale-0"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="w-8 h-8 border-2 border-orange-500/20 border-t-orange-500 rounded-full animate-spin"></div>
                      </div>
                    )}
                    
                    {/* Overlay */}
                    <div className="absolute top-0 left-0 w-full p-2 bg-gradient-to-b from-black/80 to-transparent flex justify-between items-start font-mono">
                      <div className="flex items-center gap-2">
                        <div className="px-1.5 py-0.5 bg-red-600 rounded text-[9px] font-black text-white animate-pulse">REC</div>
                        <span className="text-[10px] text-white font-mono bg-black/40 px-1 rounded">CH-{i+1}</span>
                      </div>
                      <span className="text-[9px] text-gray-400">FPS: 30.0</span>
                    </div>

                    <div className="absolute inset-0 border-2 border-orange-500/0 group-hover:border-orange-500/30 transition-all pointer-events-none"></div>
                    
                    <div className="absolute bottom-2 right-2 flex gap-1 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <button className="bg-black/80 p-2 rounded-md hover:bg-orange-500 transition text-white active:scale-90">
                        <i className="fas fa-expand text-xs"></i>
                      </button>
                    </div>
                  </div>
               ))}
             </div>
          </div>
        </div>

        {/* Footer Dashboard */}
        <div className="p-2 bg-[#0a0a0a] border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-4 px-6 items-center z-20 font-mono">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
             <span className="text-[10px] text-gray-500 font-bold uppercase">TRAFFIC_ENCRYPTED</span>
          </div>
          
          <div className="flex items-center gap-6 border-l border-white/5 pl-4">
             <div className="flex flex-col">
                <span className="text-[8px] text-gray-500 uppercase">DOWNLINK</span>
                <span className="text-[10px] text-blue-400">14.2MB/S</span>
             </div>
             <div className="flex flex-col">
                <span className="text-[8px] text-gray-500 uppercase">LATENCY</span>
                <span className="text-[10px] text-green-400">24MS</span>
             </div>
          </div>

          <div className="hidden md:flex items-center gap-2 border-l border-white/5 pl-4">
             <span className="text-[10px] text-gray-500">BUF_LEVEL: 98.4%</span>
          </div>

          <div className="hidden md:block text-right">
             <span className="text-[10px] text-orange-400 font-black tracking-widest uppercase italic">AMP_ENGINEERING_SEC_P2P</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CloudViewer;