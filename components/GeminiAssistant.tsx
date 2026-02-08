import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Loader2, Sparkles, HelpCircle } from 'lucide-react';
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
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStateRef = useRef({
    dragging: false,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0
  });
  const dragMovedRef = useRef(false);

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

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragStateRef.current.dragging) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      dragMovedRef.current = true;
    }
    setDragOffset({
      x: dragStateRef.current.originX + dx,
      y: dragStateRef.current.originY + dy
    });
  };

  const handleMouseUp = () => {
    if (!dragStateRef.current.dragging) return;
    dragStateRef.current.dragging = false;
    window.removeEventListener('mousemove', handleMouseMove);
    window.removeEventListener('mouseup', handleMouseUp);
  };

  const handleDragStart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      originX: dragOffset.x,
      originY: dragOffset.y
    };
    dragMovedRef.current = false;
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleToggleOpen = () => {
    if (dragMovedRef.current) return;
    setIsOpen(!isOpen);
  };

  const getRoutingHint = () => {
    if (currentRole === UserRole.DISTRIBUTOR || currentRole === UserRole.PARTNER_SI) {
      return '已为您生成渠道支持咨询单，并同步给对应区域的渠道经理与服务团队，后续将通过电话或邮箱与您联系。';
    }
    if (currentRole === UserRole.CUSTOMER) {
      return '已为您生成已签约客户服务咨询单，并自动分配给您所在区域的客户经理与服务工程师团队。';
    }
    if (currentRole === UserRole.NB) {
      return '已为您生成新客户商机线索，并转交给负责您所在区域的新客户拓展团队。';
    }
    return '已为您生成全国热线咨询单，将由就近区域的理光销售/服务顾问与您取得联系。';
  };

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

  const handleEscalateToHuman = () => {
    const now = Date.now();
    const userMsg: ChatMessage = {
      id: `${now}`,
      role: 'user',
      text: '我希望由理光的人工顾问跟进本次咨询，并通过电话或邮箱联系我。',
      timestamp: now,
    };
    const modelMsg: ChatMessage = {
      id: `${now + 1}`,
      role: 'model',
      text: getRoutingHint(),
      timestamp: now + 1,
    };
    setMessages(prev => [...prev, userMsg, modelMsg]);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onMouseDown={handleDragStart}
        onClick={handleToggleOpen}
        className={`fixed z-50 p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center ${
          isOpen ? 'bg-gray-700 rotate-90' : 'bg-ricoh-red hover:bg-red-700 hover:scale-105'
        } text-white`}
        style={{
          bottom: '33vh',
          right: '33vw',
          transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)`
        }}
        title="智能助手"
      >
        {isOpen ? <X size={24} /> : <Bot size={26} />}
      </button>

      {isOpen && (
        <div
          className="fixed w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl z-50 border border-gray-200 flex flex-col overflow-hidden animate-fade-in-up h-[500px]"
          style={{
            bottom: 'calc(33vh + 80px)',
            right: 'calc(33vw - 160px)',
            transform: `translate(${dragOffset.x}px, ${dragOffset.y}px)`
          }}
        >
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
            <div className="flex items-center justify-between mt-2">
              <span className="text-[10px] text-gray-400">AI 可能会犯错。请核实重要信息。</span>
              <button
                type="button"
                onClick={handleEscalateToHuman}
                className="text-[10px] text-ricoh-red font-semibold hover:underline"
              >
                需要人工跟进？一键生成咨询线索
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default GeminiAssistant;
