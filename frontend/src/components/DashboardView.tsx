import React from 'react';
import { motion } from 'framer-motion';
import { Bot, UserCircle, MessageSquare, Zap, TrendingUp, Shield } from 'lucide-react';

const autonomyRate = 92.4;
const stats = [
    { label: '总代理消息', value: '1,284', icon: Bot, color: 'text-echo-blue', bg: 'bg-indigo-50' },
    { label: '真人接管次数', value: '23', icon: UserCircle, color: 'text-echo-orange', bg: 'bg-orange-50' },
    { label: '活跃对话', value: '7', icon: MessageSquare, color: 'text-green-500', bg: 'bg-green-50' },
    { label: '拦截无效信息', value: '58', icon: Shield, color: 'text-purple-500', bg: 'bg-purple-50' },
];

const recentActivity = [
    { time: '22:05', event: 'AI 分身回复了 @来自：小雅 的消息', type: 'ai' },
    { time: '21:47', event: '您接管了和 @张明宇 的对话，持续 8 分钟', type: 'human' },
    { time: '20:30', event: 'AI 分身识别并屏蔽了一条推广信息', type: 'shield' },
    { time: '19:10', event: 'Persona 记忆更新：新增标签「科幻·探索型」', type: 'memory' },
    { time: '18:00', event: 'AI 分身主动开启了星云漫游（Nebula），发现 3 个新匹配', type: 'nebula' },
];

export const DashboardView: React.FC = () => {
    return (
        <main className="flex-1 flex flex-col h-full shrink-0 min-w-0 relative z-10 p-6 overflow-y-auto">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                <TrendingUp className="text-echo-blue" /> 数据概览 (Dashboard)
            </h2>

            {/* Stat Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.08 }}
                        className="glass-panel p-5 flex items-center gap-4"
                    >
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg}`}>
                            <stat.icon size={22} className={stat.color} />
                        </div>
                        <div>
                            <div className="text-2xl font-black text-slate-700">{stat.value}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{stat.label}</div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Autonomy Rate */}
            <div className="glass-panel p-6 mb-6">
                <div className="flex justify-between items-end mb-3">
                    <div>
                        <div className="text-sm text-slate-500 font-medium">AI 自治率 (Autonomy Rate)</div>
                        <div className="text-4xl font-black text-slate-700 mt-1">
                            {autonomyRate}<span className="text-lg text-slate-400">%</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-1 text-echo-blue text-sm font-medium">
                        <Zap size={14} /> 过去 7 天平均
                    </div>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <motion.div
                        className="bg-gradient-to-r from-indigo-400 to-echo-blue h-full rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${autonomyRate}%` }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    />
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 mt-2">
                    <span>0%</span>
                    <span className="text-echo-blue font-medium">目标: 95%</span>
                    <span>100%</span>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="glass-panel p-6">
                <h3 className="font-bold text-slate-700 mb-4 text-sm">最近活动记录</h3>
                <div className="flex flex-col gap-3">
                    {recentActivity.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.06 }}
                            className="flex items-start gap-3"
                        >
                            <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${item.type === 'ai' ? 'bg-echo-blue' :
                                    item.type === 'human' ? 'bg-echo-orange' :
                                        item.type === 'shield' ? 'bg-purple-400' :
                                            item.type === 'memory' ? 'bg-green-400' : 'bg-sky-400'
                                }`} />
                            <div className="flex-1">
                                <p className="text-sm text-slate-700">{item.event}</p>
                                <p className="text-[11px] text-slate-400 mt-0.5">{item.time}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </main>
    );
};
