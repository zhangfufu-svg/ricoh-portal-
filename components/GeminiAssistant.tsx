import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Loader2, Sparkles, HelpCircle } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, UserRole } from '../types';
import { AI_QUICK_QUESTIONS } from '../constants';

interface GeminiAssistantProps {
  userRole?: UserRole;
}

const GeminiAssistant: React.FC<GeminiAssistantProps> = ({ userRole }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<UserRole>(() => {
    return userRole || (localStorage.getItem('user_identity') as UserRole) || UserRole.VISITOR;
  });

  // 监听外部传入的 userRole 变化，确保视角切换时 AI 提问实时更新
  useEffect(() => {
    if (userRole && userRole !== currentRole) {
      setCurrentRole(userRole);
    }
  }, [userRole]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'model', text: '您好！我是 Rico，您的理光智能助手。请问今天有什么可以帮您？我可以协助您进行产品选型、故障排除或查询信息。', timestamp: Date.now() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const role = (localStorage.getItem('user_identity') as UserRole) || UserRole.VISITOR;
      setCurrentRole(role);
    }
  }, [isOpen]);

  const handleSend = async (textOverride?: string) => {
    const messageText = textOverride || input;
    if (!messageText.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: messageText,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textOverride) setInput('');
    setIsLoading(true);

    try {
      const responseText = await sendMessageToGemini(messageText);
      const modelMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, modelMsg]);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          isOpen ? 'bg-gray-700 rotate-90' : 'bg-ricoh-red hover:bg-red-700 hover:scale-105'
        } text-white`}
        title="智能助手"
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl z-50 border border-gray-200 flex flex-col overflow-hidden animate-fade-in-up h-[500px]">
          {/* Header */}
          <div className="bg-gradient-to-r from-ricoh-red to-red-600 p-4 flex items-center justify-between text-white">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-1.5 rounded-full">
                <Bot size={20} />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Rico 智能助手</h3>
                <p className="text-[10px] text-white/80 flex items-center gap-1">
                  <Sparkles size={8} /> Powered by Gemini
                </p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex w-full ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
                    msg.role === 'user'
                      ? 'bg-ricoh-red text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start w-full">
                 <div className="bg-white text-gray-500 border border-gray-200 px-4 py-2 rounded-2xl rounded-bl-none text-xs flex items-center gap-2 shadow-sm">
                   <Loader2 size={12} className="animate-spin" /> 思考中...
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Role-based Quick Questions */}
          <div className="px-3 py-2 bg-white border-t border-gray-100">
            <div className="flex items-center gap-1.5 mb-2 px-1">
              <HelpCircle size={12} className="text-ricoh-red" />
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">猜你想问</span>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar scroll-smooth">
              {(AI_QUICK_QUESTIONS[currentRole] || AI_QUICK_QUESTIONS[UserRole.VISITOR] || []).map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={isLoading}
                  className="whitespace-nowrap px-3 py-1.5 bg-gray-50 hover:bg-red-50 hover:text-red-600 border border-gray-100 rounded-full text-[11px] font-medium transition-all text-gray-600 flex-shrink-0"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-gray-100">
            <div className="relative flex items-center">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="询问产品或服务支持..."
                className="w-full pl-4 pr-12 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-ricoh-red/50 transition-all"
              />
              <button
                onClick={() => handleSend()}
                disabled={isLoading || !input.trim()}
                className="absolute right-2 p-2 bg-ricoh-red text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </div>
            <div className="text-center mt-2">
              <span className="text-[10px] text-gray-400">AI 可能会犯错。请核实重要信息。</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiAssistant;
