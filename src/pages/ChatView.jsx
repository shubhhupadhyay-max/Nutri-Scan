import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { Send, Sparkles, Navigation } from 'lucide-react';

export default function ChatView() {
  const profile = useUserStore((state) => state.profile);
  const scanHistory = useUserStore((state) => state.scanHistory || []);
  const location = useLocation();
  const navigate = useNavigate();
  
  const [messages, setMessages] = useState([
    { id: 1, sender: 'ai', text: `Hi ${profile?.name || 'there'}! I'm your SmartFood AI assistant. How can I help you reach your ${profile?.goal || 'fitness'} goals today?` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  // Auto-fill from dashboard dashboard if passed
  useEffect(() => {
    if (location.state?.initialPrompt) {
      setInput(location.state.initialPrompt);
      // clear the state so it doesn't loop
      window.history.replaceState({}, document.title)
    }
  }, [location.state]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const generateResponse = (userText) => {
    const text = userText.toLowerCase();
    const latestScan = scanHistory[0];

    if (text.includes('alternative') || text.includes('suggest')) {
       if (latestScan && latestScan.trait === 'High Sugar') {
          return `Since you recently scanned ${latestScan.name}, I'd suggest swapping it for a high-protein Greek yogurt with no added sugars to better align with your ${profile?.goal} goal.`;
       }
       return "For a healthier snack alternative, consider roasted almonds or carrot sticks with hummus. They provide great satiating energy without the sugar crash!";
    }
    
    if (text.includes('healthy') || text.includes('good') || text.includes('bad')) {
       if (latestScan) {
           return `Looking at your recent scan of ${latestScan.name}, it has ${latestScan.cal} calories. Given your target for ${profile?.goal}, it's ${latestScan.tag === 'Good' ? 'a perfect fit!' : 'something to eat strictly in moderation.'}`;
       }
       return "Healthy is all about balance! Try to focus on whole foods—vegetables, lean proteins, and complex carbohydrates.";
    }

    if (text.includes('limit') || text.includes('safe') || text.includes('sodium')) {
       return "As a general rule, the WHO recommends keeping refined sugars under 25g per day, and sodium strictly under 2,000mg to prevent long-term cardiovascular issues.";
    }

    return `That's an excellent question! Nutrition can be confusing, but based on your profile (${profile?.age} years old, aiming to ${profile?.goal}), focusing on consistent hydration and hitting your daily protein threshold will be your biggest drivers of success!`;
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { id: Date.now(), sender: 'user', text: userMsg }]);
    setIsTyping(true);

    setTimeout(() => {
      const aiReply = generateResponse(userMsg);
      setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'ai', text: aiReply }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-60px)] md:h-screen bg-slate-50 md:pl-8 pb-10 md:pb-0 font-sans">
      <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
         <div className="flex items-center gap-3">
           <div className="bg-[#Edfaf1] text-[#0F9D58] p-2.5 rounded-xl"><Sparkles size={20} /></div>
           <div>
              <h1 className="text-sm font-extrabold text-[#1E293B]">AI Health Assistant</h1>
              <p className="text-[10px] text-[#0F9D58] font-bold tracking-widest uppercase flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0F9D58] animate-pulse"></span> Online
              </p>
           </div>
         </div>
      </header>

      <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6" ref={scrollRef}>
         {messages.map(msg => (
           <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[85%] md:max-w-[65%] p-4 rounded-[1.5rem] shadow-[0_2px_10px_rgba(0,0,0,0.02)] ${msg.sender === 'user' ? 'bg-[#0F9D58] text-white rounded-br-sm' : 'bg-white border border-slate-100 text-[#1E293B] rounded-bl-sm'}`}>
                 <p className="text-[13px] leading-relaxed font-medium">{msg.text}</p>
              </div>
           </div>
         ))}
         {isTyping && (
           <div className="flex justify-start">
             <div className="bg-white border border-slate-100 p-5 rounded-[1.5rem] rounded-bl-sm flex gap-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
               <span className="w-2 h-2 bg-slate-300 rounded-full animate-bounce"></span>
               <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
               <span className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
             </div>
           </div>
         )}
      </div>

      <div className="bg-white border-t border-slate-200 p-4 pb-safe mt-auto">
         <div className="flex justify-start gap-2 mb-4 overflow-x-auto pb-1 hide-scrollbar -mx-4 px-4">
            {['Is this healthy?', 'Suggest better alternative', 'Safe sodium limits?'].map((q, i) => (
               <button key={i} onClick={() => setInput(q)} className="shrink-0 bg-white text-[#64748B] hover:text-[#0F9D58] border border-slate-200 rounded-full px-4 py-2 text-xs font-bold transition-all shadow-sm">
                 {q}
               </button>
            ))}
         </div>
         <div className="flex items-center gap-3">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about ingredients, diets, or alternatives..."
              className="flex-1 bg-[#F9FAFB] border border-slate-200 rounded-full py-3.5 px-5 text-sm font-medium focus:outline-none focus:border-[#0F9D58] focus:ring-1 focus:ring-[#0F9D58] transition-all placeholder:text-slate-400"
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim()}
              className="bg-[#0F9D58] text-white p-3.5 rounded-full hover:bg-[#0B854A] disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm shrink-0 flex items-center justify-center h-12 w-12"
            >
              <Navigation size={18} className="rotate-45 -ml-1" />
            </button>
         </div>
      </div>
    </div>
  );
}
