import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { getRemedyAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: 'Hello, Dr. Gupta. I am Clinicox. I blend modern diagnostics with traditional wisdom to provide evidence-backed integrative therapies. How can I assist with your case today?',
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const responseText = await getRemedyAdvice(history, userMsg.text);
      
      setMessages(prev => [...prev, {
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      }]);
    } catch (err) {
        // Error handled service side
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 h-full max-w-5xl mx-auto flex flex-col">
      <div className="mb-6 border-b border-[var(--border-color)] pb-6">
        <h2 className="text-2xl font-bold text-[var(--text-main)] flex items-center gap-3">
            <div className="p-2 bg-[var(--col-primary-dim)] rounded-lg text-[var(--col-deep)]">
                <Sparkles size={24} />
            </div>
            Clinicox AI Assistant
        </h2>
        <p className="text-[var(--text-muted)] mt-1">Blend modern diagnostics with traditional wisdom from Ayurveda, TCM, and more.</p>
      </div>

      <div className="flex-1 bg-[var(--bg-card)] rounded-xl shadow-sm border border-[var(--border-color)] flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {messages.map((msg, idx) => {
            const isUser = msg.role === 'user';
            return (
              <div key={idx} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex max-w-[85%] gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 shadow-sm ${isUser ? 'bg-[var(--col-deep)] text-white' : 'bg-[var(--col-primary)] text-[var(--sidebar-bg)]'}`}>
                    {isUser ? <User size={16} /> : <Bot size={18} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                    isUser 
                      ? 'bg-[var(--col-deep)] text-white rounded-tr-none' 
                      : 'bg-[var(--bg-main)] text-[var(--text-main)] border border-[var(--border-color)] rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              </div>
            );
          })}
          {isLoading && (
             <div className="flex justify-start">
                <div className="flex max-w-[80%] gap-3">
                   <div className="w-9 h-9 rounded-full bg-[var(--col-primary)] text-[var(--sidebar-bg)] flex items-center justify-center flex-shrink-0">
                        <Bot size={18} />
                   </div>
                   <div className="bg-[var(--bg-main)] p-4 rounded-2xl rounded-tl-none border border-[var(--border-color)]">
                        <div className="flex gap-1">
                            <span className="w-2 h-2 bg-[var(--col-deep)] rounded-full animate-bounce"></span>
                            <span className="w-2 h-2 bg-[var(--col-deep)] rounded-full animate-bounce delay-75"></span>
                            <span className="w-2 h-2 bg-[var(--col-deep)] rounded-full animate-bounce delay-150"></span>
                        </div>
                   </div>
                </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-[var(--bg-card)] border-t border-[var(--border-color)]">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about integrative treatments..."
              className="flex-1 p-3 bg-[var(--bg-input)] border border-[var(--border-color)] text-[var(--text-main)] rounded-xl focus:outline-none focus:ring-2 focus:ring-[var(--col-primary)] transition-all placeholder-[var(--text-muted)]"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="bg-[var(--col-deep)] text-white px-5 rounded-xl hover:bg-opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-md"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-[11px] text-[var(--text-muted)] mt-3 text-center">
            Clinicox assists with research and suggestions. Always verify with clinical protocols.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;