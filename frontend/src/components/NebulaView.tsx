import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, User, Star, MessageCircle, Sparkles } from 'lucide-react';

const nebulaPosts = [
    {
        id: 1,
        name: '林晓宇',
        avatar: 'https://ui-avatars.com/api/?name=Lin+Xiao&background=6366f1&color=fff',
        content: '深夜孤读《三体》，宇宙黑暗森林法则让我脊背发凉……你们觉得人类文明还有希望吗？',
        tags: ['科幻', '哲学'],
        match: 94,
        replies: 12,
        stars: 38,
        timeAgo: '2分钟前',
    },
    {
        id: 2,
        name: '顾思远',
        avatar: 'https://ui-avatars.com/api/?name=Gu+Si&background=ec4899&color=fff',
        content: '刚刚重构了一个让我痛苦了三周的模块，代码行数从 1200 降到了 180，感觉人生都升华了。',
        tags: ['代码', '重构'],
        match: 89,
        replies: 7,
        stars: 24,
        timeAgo: '15分钟前',
    },
    {
        id: 3,
        name: '沈月然',
        avatar: 'https://ui-avatars.com/api/?name=Shen+Yue&background=f59e0b&color=fff',
        content: '今天第一次尝试晨间冥想，静默 20 分钟后发现自己居然哭了，不知道是什么情绪。',
        tags: ['冥想', '内心'],
        match: 72,
        replies: 21,
        stars: 55,
        timeAgo: '43分钟前',
    },
    {
        id: 4,
        name: '陈博远',
        avatar: 'https://ui-avatars.com/api/?name=Chen+Bo&background=10b981&color=fff',
        content: '用 Rust 写了个小型 HTTP 服务器，性能数据让我感动到想哭。C++ 的反人类时代结束了。',
        tags: ['Rust', '极客'],
        match: 85,
        replies: 33,
        stars: 91,
        timeAgo: '1小时前',
    },
];

export const NebulaView: React.FC = () => {
    const [scanning, setScanning] = useState(false);
    const [scanned, setScanned] = useState(false);

    const handleScan = () => {
        setScanning(true);
        setTimeout(() => {
            setScanning(false);
            setScanned(true);
        }, 2000);
    };

    return (
        <main className="flex-1 flex flex-col h-full shrink-0 min-w-0 relative z-10 p-6 overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                    <Activity className="text-echo-blue" /> 星云漫游 (Nebula)
                </h2>
                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleScan}
                    disabled={scanning}
                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-echo-blue text-white px-5 py-2.5 rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-echo-blue/30 transition-all disabled:opacity-60"
                >
                    <motion.div animate={scanning ? { rotate: 360 } : { rotate: 0 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                        <Sparkles size={16} />
                    </motion.div>
                    {scanning ? 'AI 分身正在漫游...' : '启动 AI 漫游扫描'}
                </motion.button>
            </div>

            {scanned && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-4 px-4 py-3 bg-echo-blue/10 border border-echo-blue/20 rounded-xl text-sm text-echo-blue font-medium flex items-center gap-2"
                >
                    <Sparkles size={14} />
                    AI 分身已扫描完成！发现 4 个高匹配度节点，已按匹配度排序展示。
                </motion.div>
            )}

            <div className="flex flex-col gap-4">
                <AnimatePresence>
                    {nebulaPosts.map((post, i) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className="glass-panel p-5"
                        >
                            <div className="flex items-start gap-3">
                                <img src={post.avatar} alt={post.name} className="w-10 h-10 rounded-full border-2 border-white shadow-sm shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-slate-800 text-sm">{post.name}</span>
                                            <span className="text-xs text-slate-400">{post.timeAgo}</span>
                                        </div>
                                        <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-echo-blue/10 text-echo-blue border border-echo-blue/20 shrink-0">
                                            ⚡ {post.match}% 匹配
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-700 leading-relaxed mb-3">{post.content}</p>
                                    <div className="flex items-center gap-3">
                                        <div className="flex gap-1.5">
                                            {post.tags.map(tag => (
                                                <span key={tag} className="text-[11px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-md border border-slate-200">{tag}</span>
                                            ))}
                                        </div>
                                        <div className="ml-auto flex items-center gap-3 text-slate-400 text-xs">
                                            <span className="flex items-center gap-1"><MessageCircle size={13} /> {post.replies}</span>
                                            <span className="flex items-center gap-1"><Star size={13} /> {post.stars}</span>
                                        </div>
                                        <button className="text-[11px] bg-echo-blue text-white px-3 py-1 rounded-lg hover:bg-indigo-600 transition-colors">
                                            <User size={11} className="inline mr-1" />让分身回应
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </main>
    );
};
