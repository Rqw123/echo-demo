import React, { useEffect, useRef } from 'react';
import { Send, UserCircle, Bot, Zap, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Message {
    id: number;
    role: string;
    content: string;
    timestamp: number;
    source: string;
}

interface ChatViewProps {
    messages: Message[];
    takeover: boolean;
    inputText: string;
    setInputText: (text: string) => void;
    sendMessage: () => void;
    toggleTakeover: () => void;
    connected?: boolean;
}

export const ChatView: React.FC<ChatViewProps> = ({
    messages,
    takeover,
    inputText,
    setInputText,
    sendMessage,
    toggleTakeover,
    connected = false,
}) => {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    return (
        <main className="flex-1 flex flex-col h-full shrink-0 min-w-0 relative z-10 transition-all">
            {/* Top Floating Glass Header */}
            <header className="glass-pill px-6 py-4 flex items-center justify-between mb-4 z-20 shrink-0">
                <div className="flex items-center gap-4">
                    <motion.div
                        animate={takeover ? { scale: [1, 1.1, 1] } : { scale: [1, 1.05, 1] }}
                        transition={{ repeat: Infinity, duration: takeover ? 3 : 5, ease: "easeInOut" }}
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg bg-gradient-to-br 
            ${takeover ? 'from-orange-400 to-echo-orange shadow-echo-orange/30' : 'from-indigo-400 to-echo-blue shadow-echo-blue/30'} text-white`}>
                        {takeover ? <UserCircle size={24} /> : <Bot size={24} />}
                    </motion.div>
                    <div>
                        <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                            当前对话代理
                            <span className={`text-[10px] uppercase px-2 py-0.5 rounded-full font-bold border 
                ${takeover ? 'border-echo-orange/30 text-echo-orange bg-echo-orange/10' : 'border-echo-blue/30 text-echo-blue bg-echo-blue/10'}`}>
                                {takeover ? '真人模式 (Manual)' : 'AI 分身托管 (Proxy)'}
                            </span>
                        </h2>
                        <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                            <span className={`w-2 h-2 rounded-full ${takeover ? 'bg-echo-orange animate-pulse' : 'bg-echo-blue'}`} />
                            {takeover ? '当前由您直接掌控该对话，您的发言代表本人真实意愿。' : '当前节点由极光 AI 分身接管，自动学习并辅助应答。'}
                        </div>
                    </div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={toggleTakeover}
                    className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-[14px] transition-all duration-300 shadow-md border
            ${takeover
                            ? 'bg-gradient-to-r from-echo-orange to-orange-500 text-white border-transparent shadow-echo-orange/30 hover:shadow-echo-orange/50'
                            : 'bg-white text-slate-800 border-slate-200 hover:border-echo-blue/50 hover:bg-slate-50'
                        }`}
                >
                    {takeover ? <Zap size={18} /> :
                        <><Bot size={18} className="text-echo-blue" /> <span className="text-echo-blue">接管对话 (Takeover)</span></>}
                    {takeover && '释放代理 (Release)'}
                </motion.button>
            </header>

            {/* Chat Area */}
            <div className="glass-panel flex-1 flex flex-col overflow-hidden relative shadow-md">
                {/* Messages Scroll Area */}
                <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
                    <AnimatePresence>
                        {messages.length === 0 && (
                            <div className="m-auto text-center opacity-50 flex flex-col items-center">
                                <Bot size={48} className="text-slate-400 mb-4" />
                                <p>这里很安静... 给分身发个消息激活它吧</p>
                            </div>
                        )}
                        {messages.map((msg, index) => {
                            const isSystem = msg.role === 'system';
                            const isRight = msg.role === 'user';
                            const isAI = msg.source === 'ai';

                            if (isSystem) {
                                return (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        key={msg.id || `sys-${index}`}
                                        className="flex justify-center my-2"
                                    >
                                        <span className="bg-slate-200/50 text-slate-500 text-xs px-4 py-1.5 rounded-full font-medium flex items-center gap-2 backdrop-blur-sm border border-slate-300/50">
                                            <Info size={12} /> {msg.content}
                                        </span>
                                    </motion.div>
                                );
                            }

                            const bubbleColor = isRight
                                ? 'bg-white text-slate-800 border border-slate-200 shadow-sm rounded-br-sm'
                                : (isAI
                                    ? 'bg-gradient-to-r from-indigo-50 to-echo-blue/10 text-slate-800 border border-echo-blue/20 rounded-bl-sm'
                                    : 'bg-gradient-to-r from-orange-50 to-echo-orange/10 text-slate-800 border border-echo-orange/20 rounded-bl-sm');

                            return (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    key={msg.id || index}
                                    className={`flex w-full group ${isRight ? 'justify-end' : 'justify-start'}`}
                                >
                                    {!isRight && (
                                        <div className={`mr-3 mt-auto mb-1 shrink-0 w-8 h-8 flex items-center justify-center rounded-xl shadow-sm text-white relative z-10 
                         ${isAI ? 'bg-gradient-to-br from-indigo-400 to-echo-blue' : 'bg-gradient-to-br from-orange-400 to-echo-orange'}`}>
                                            {isAI ? <Bot size={16} /> : <UserCircle size={16} />}
                                        </div>
                                    )}

                                    <div className={`max-w-[75%] px-5 py-3.5 rounded-[1.5rem] text-[15px] leading-relaxed relative ${bubbleColor}`}>
                                        {msg.content}
                                        <div className={`text-[10px] mt-2 opacity-40 font-medium tracking-wide ${isRight ? 'text-right' : 'text-left'}`}>
                                            {new Date(msg.timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {isRight ? '我' : (isAI ? '极光 AI' : '真人接管')}
                                        </div>
                                    </div>

                                    {isRight && (
                                        <div className="ml-3 mt-auto mb-1 shrink-0 w-8 h-8 flex items-center justify-center rounded-xl shadow-sm bg-slate-800 text-white relative z-10">
                                            <UserCircle size={16} />
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                    <div ref={messagesEndRef} className="h-4" />
                </div>

                {/* Input Interface */}
                <div className="p-4 bg-white/60 backdrop-blur-md border-t border-white/80 sticky bottom-0">
                    <div className="relative flex items-end">
                        <textarea
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' && !e.shiftKey) {
                                    e.preventDefault();
                                    sendMessage();
                                }
                            }}
                            placeholder={takeover ? "输入消息 (接管模式 · 橘色显示)..." : "给 ECHO 分身发消息 (配置 API Key 后可真实对话)..."}
                            className={`w-full max-h-32 min-h-[56px] py-4 pl-6 pr-16 rounded-[1.5rem] border-2 bg-white/80 shadow-inner outline-none transition-colors resize-none overflow-y-auto
                  ${takeover ? 'border-echo-orange/30 focus:border-echo-orange focus:bg-white' : 'border-echo-blue/30 focus:border-echo-blue focus:bg-white'}`}
                            rows={1}
                        />
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={sendMessage}
                            className={`absolute right-2 bottom-2 w-10 h-10 flex items-center justify-center rounded-xl shadow-md text-white transition-all
                  ${takeover ? 'bg-gradient-to-b from-orange-400 to-echo-orange hover:shadow-echo-orange/40' : 'bg-gradient-to-b from-indigo-400 to-echo-blue hover:shadow-echo-blue/40'}`}
                        >
                            <Send size={18} className="ml-0.5" />
                        </motion.button>
                    </div>
                    {/* SSE Connection Status */}
                    <div className="flex justify-between items-center px-4 mt-3">
                        <p className="text-[11px] text-slate-400 flex items-center gap-1.5 font-medium">
                            <span className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${connected ? 'bg-green-400 animate-pulse' : 'bg-amber-400'}`} />
                            {connected
                                ? (takeover ? '真人接管中 · 实时同步已连接' : 'AI 代理运行中 · 实时同步已连接')
                                : '正在连接实时服务...'}
                        </p>
                        <p className="text-[11px] text-slate-400 font-medium">Enter 发送 · Shift+Enter 换行</p>
                    </div>
                </div>
            </div>
        </main>
    );
};
