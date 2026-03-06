import React from 'react';
import { motion } from 'framer-motion';
import { Users, MessageCircle, Star } from 'lucide-react';

const connections = [
    {
        id: 1,
        name: '小雅',
        avatar: 'https://ui-avatars.com/api/?name=Xiao+Ya&background=d946ef&color=fff',
        bio: '科幻·设计·慢生活',
        match: 88,
        aiHandled: 14,
        humanHandled: 3,
        lastMsg: 'AI 分身：「我也觉得刘慈欣对技术乐观主义的诠释很独到...」',
        lastTime: '昨晚 23:41',
        status: 'AI代理中',
    },
    {
        id: 2,
        name: '张明宇',
        avatar: 'https://ui-avatars.com/api/?name=Zhang+Ming&background=3b82f6&color=fff',
        bio: '工程师·跑步·极简主义',
        match: 76,
        aiHandled: 8,
        humanHandled: 7,
        lastMsg: '真人接管：「这个方案我们要当面聊一下才能确定。」',
        lastTime: '今天 21:47',
        status: '真人接管',
    },
    {
        id: 3,
        name: '陈博远',
        avatar: 'https://ui-avatars.com/api/?name=Chen+Bo&background=10b981&color=fff',
        bio: 'Rust / Go · 开源爱好者',
        match: 85,
        aiHandled: 21,
        humanHandled: 1,
        lastMsg: 'AI 分身：「Rust 的内存安全模型确实改变了系统编程的范式...」',
        lastTime: '1小时前',
        status: 'AI代理中',
    },
];

export const NetworkView: React.FC = () => {
    return (
        <main className="flex-1 flex flex-col h-full shrink-0 min-w-0 relative z-10 p-6 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <Users className="text-echo-blue" /> 关系网谱 (Network)
            </h2>

            <div className="flex flex-col gap-4">
                {connections.map((conn, i) => (
                    <motion.div
                        key={conn.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="glass-panel p-5"
                    >
                        <div className="flex items-start gap-4">
                            <img src={conn.avatar} alt={conn.name} className="w-12 h-12 rounded-full border-2 border-white shadow-md shrink-0" />
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <div>
                                        <span className="font-bold text-slate-800">{conn.name}</span>
                                        <span className="text-xs text-slate-400 ml-2">{conn.bio}</span>
                                    </div>
                                    <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${conn.status === 'AI代理中'
                                            ? 'bg-echo-blue/10 text-echo-blue border-echo-blue/20'
                                            : 'bg-echo-orange/10 text-echo-orange border-echo-orange/20'
                                        }`}>
                                        {conn.status}
                                    </span>
                                </div>

                                {/* Match & stats row */}
                                <div className="flex items-center gap-4 mb-3">
                                    <span className="text-xs text-slate-500">匹配度 <strong className="text-echo-blue">{conn.match}%</strong></span>
                                    <span className="text-xs text-slate-500 flex items-center gap-1">
                                        <MessageCircle size={11} className="text-echo-blue" /> AI处理 {conn.aiHandled}条
                                    </span>
                                    <span className="text-xs text-slate-500 flex items-center gap-1">
                                        <Star size={11} className="text-echo-orange" /> 真人接管 {conn.humanHandled}次
                                    </span>
                                </div>

                                {/* Match bar */}
                                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mb-3">
                                    <div
                                        className={`h-full rounded-full ${conn.status === 'AI代理中' ? 'bg-gradient-to-r from-indigo-400 to-echo-blue' : 'bg-gradient-to-r from-orange-400 to-echo-orange'}`}
                                        style={{ width: `${conn.match}%` }}
                                    />
                                </div>

                                {/* Last message preview */}
                                <div className="bg-slate-50 rounded-xl px-3 py-2 border border-slate-100">
                                    <p className="text-xs text-slate-600 truncate">{conn.lastMsg}</p>
                                    <p className="text-[10px] text-slate-400 mt-0.5">{conn.lastTime}</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </main>
    );
};
