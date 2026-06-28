import React, { useState, useRef, useEffect } from 'react';
import { askExpert } from '../services/geminiService';

const ExpertAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, loading]);

  const handleSend = async () => {
    if (!query.trim()) return;
    const userMsg = query;
    const isFirst = history.length === 0;
    setQuery('');
    setHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);
    
    const response = await askExpert(userMsg, isFirst);
    setHistory(prev => [...prev, { role: 'bot', text: response || "" }]);
    setLoading(false);
  };

  return (
    <div className={`fixed bottom-4 right-4 z-[60] flex flex-col items-end transition-all duration-500 ease-in-out ${isOpen ? 'w-80 md:w-96 scale-100' : 'w-auto'}`}>
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200 w-full mb-3 overflow-hidden flex flex-col h-[500px] animate-slide-up origin-bottom-right">
          <div className="bg-[#232f3e] p-4 text-white flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl -translate-y-16 translate-x-16"></div>
            <h3 className="font-bold flex items-center gap-3 relative z-10">
              <div className="w-8 h-8 rounded-full border-2 border-white bg-blue-600 flex items-center justify-center relative shadow-inner">
                <div className="w-0.5 h-3 bg-white absolute top-1 transform origin-bottom rotate-45"></div>
                <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-widest leading-none">Amp sight</p>
                <p className="text-[9px] text-orange-400 font-bold tracking-widest uppercase mt-1 animate-pulse">Engineering AI Online</p>
              </div>
            </h3>
            <button onClick={() => setIsOpen(false)} className="w-8 h-8 rounded-full hover:bg-white/10 transition flex items-center justify-center active:scale-90"><i className="fas fa-times"></i></button>
          </div>
          
          <div ref={scrollRef} className="flex-1 p-5 overflow-y-auto bg-gray-50 flex flex-col gap-4 scrollbar-hide scroll-smooth">
            <div className="bg-orange-50 p-4 rounded-2xl text-[11px] text-orange-800 border border-orange-100 font-bold leading-relaxed animate-fade-in shadow-sm">
              <i className="fas fa-info-circle mr-2"></i>
              I am "Amp sight", the unified engineering assistant for AMP Technologies. Ask me anything about our ELV (Electronic Low Voltage) hardware or installation procedures.
            </div>
            
            {history.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-slide-up`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-xs font-medium shadow-sm transition-all hover:shadow-md ${
                  msg.role === 'user' ? 'bg-[#ffd814] text-black rounded-tr-none' : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                  <div className="flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-1.5 h-1.5 bg-orange-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                    <span className="text-[9px] font-black uppercase text-gray-400 ml-2 tracking-widest">Engineering...</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t bg-white flex gap-3 shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
            <input 
              type="text" 
              placeholder="Query Amp sight..."
              className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-400 transition-all"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={loading || !query.trim()}
              className="bg-orange-400 text-black w-12 h-12 flex items-center justify-center rounded-xl hover:bg-black hover:text-white transition-all shadow-lg active:scale-90 disabled:opacity-50 disabled:scale-100"
            >
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`group bg-orange-400 text-black px-6 py-4 rounded-full shadow-2xl hover:shadow-orange-400/30 transition-all duration-500 flex items-center gap-4 font-black uppercase text-[11px] tracking-widest hover:scale-110 active:scale-95 ${isOpen ? 'rotate-90 bg-black text-white' : ''}`}
      >
        <div className="w-6 h-6 rounded-full border-2 border-blue-900 bg-white flex items-center justify-center relative shadow-sm group-hover:rotate-[360deg] transition-transform duration-1000">
           <div className="w-0.5 h-2 bg-blue-900 absolute top-1 transform origin-bottom rotate-[30deg]"></div>
           <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
        </div>
        {!isOpen && "Talk to Amp sight"}
        {isOpen && <i className="fas fa-times"></i>}
      </button>
    </div>
  );
};

export default ExpertAssistant;