"use client";

import { useState } from "react";
import { Bot, X, Send, Sparkles } from "lucide-react";

export function ShoppingAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    { role: "assistant", content: "Hola, soy tu consultor de longevidad. ¿En qué métrica de salud nos enfocamos hoy?", productContext: null as any }
  ]);

  const handleSend = async () => {
    if (!message.trim()) return;
    
    const userMsg = message;
    setMessage("");
    
    const newHistory = [...chatHistory, { role: "user", content: userMsg, productContext: null }];
    setChatHistory(newHistory);

    try {
      const apiMessages = newHistory.map(m => ({ role: m.role, content: m.content }));
      
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = await res.json();
      
      if (res.ok) {
         setChatHistory([...newHistory, { role: "assistant", content: data.message, productContext: null }]);
      } else {
         setChatHistory([...newHistory, { role: "assistant", content: "Error: " + (data.message || data.error || ""), productContext: null }]);
      }
    } catch (err) {
      setChatHistory([...newHistory, { role: "assistant", content: "Error de red al conectar con el servidor.", productContext: null }]);
    }
  };

  return (
    <>
      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-white text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-all duration-500 hover:scale-110 active:scale-95 group relative"
        >
          {/* Aura Cian */}
          <div className="absolute -inset-2 bg-cyan-400/30 rounded-full animate-pulse blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />
          
          <Bot className="h-7 w-7 relative z-10" />
          <span className="absolute top-0 right-0 z-20 flex h-4 w-4 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)] border border-black animate-bounce"></span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[600px] w-full max-w-[380px] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#050505]/95 shadow-[0_30px_60px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:right-8 sm:w-[420px] animate-in slide-in-from-bottom flex-1 transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 bg-[#0a0a0a] px-6 py-5">
            <div className="flex items-center space-x-3 group">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500 to-indigo-500 shadow-[0_0_15px_rgba(34,211,238,0.3)]">
                <Bot className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-white text-lg leading-none tracking-tight mb-1">Consultor IA</span>
                <span className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold flex items-center">
                   <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 mr-1.5 animate-pulse shadow-[0_0_5px_rgba(34,211,238,1)]"></span>
                   Analizando Bio-datos
                </span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="rounded-full p-2 text-neutral-500 hover:bg-neutral-800 hover:text-white transition-colors">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Mensajes */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {chatHistory.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'assistant' ? 'justify-start' : 'justify-end'}`}>
                <div className={`max-w-[85%] rounded-[1.5rem] px-5 py-4 text-[15px] leading-relaxed shadow-sm ${msg.role === 'assistant' ? 'bg-[#111] text-neutral-300 border border-white/5 rounded-tl-sm font-light' : 'bg-white text-black font-semibold rounded-tr-sm'}`}>
                  {msg.role === 'assistant' && (
                    <Sparkles className="h-4 w-4 text-cyan-400 inline mr-2 align-text-bottom" />
                  )}
                  {msg.content}
                  
                  {/* In-Chat Product Card */}
                  {msg.productContext && (
                    <div className="mt-4 rounded-xl border border-white/10 bg-black p-3 hover:border-cyan-500/50 transition-colors cursor-pointer group">
                       <div className="flex items-center space-x-3">
                         <div className="h-14 w-14 rounded-lg bg-gradient-to-tr from-[#222] to-[#333] shrink-0 border border-white/5"></div>
                         <div className="flex flex-1 flex-col">
                           <span className="text-xs font-bold text-white line-clamp-1 group-hover:text-cyan-400 transition-colors">{msg.productContext.title}</span>
                           <div className="flex items-center space-x-2 mt-1.5">
                             <span className="text-sm font-black text-white">{msg.productContext.price}</span>
                             <span className="text-[10px] uppercase font-bold tracking-widest rounded bg-white/10 px-1.5 py-0.5 text-neutral-400 shrink-0">{msg.productContext.discount}</span>
                           </div>
                         </div>
                       </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Area */}
          <div className="border-t border-white/5 bg-[#0a0a0a] p-5">
            <div className="relative flex items-center">
              <input 
                type="text" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ej. ¿Cómo mejoro mi sueño REM?"
                className="w-full font-light rounded-[1.25rem] border border-neutral-800 bg-[#111] py-4 pl-5 pr-14 text-sm text-white placeholder-neutral-600 transition-colors focus:border-cyan-500/50 focus:bg-[#1a1a1a] focus:outline-none focus:ring-1 focus:ring-cyan-500/50"
              />
              <button 
                onClick={handleSend}
                disabled={!message.trim()}
                className="absolute right-2 rounded-xl bg-white p-2.5 text-black transition-all hover:bg-neutral-200 disabled:opacity-50 disabled:hover:bg-white active:scale-95 shadow-[0_0_10px_rgba(255,255,255,0.2)]"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="text-center text-[9px] text-neutral-600 mt-3 font-semibold tracking-widest uppercase">Conexión Segura Lab-Grade</p>
          </div>
        </div>
      )}
    </>
  );
}
