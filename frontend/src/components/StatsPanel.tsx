import React from 'react';
import { Activity } from 'lucide-react';

export const StatsPanel: React.FC = () => {
    return (
        <aside className="w-72 glass-panel flex flex-col p-5 sticky h-full shrink-0 z-10 shadow-lg">
            <h3 className="font-bold text-slate-800 tracking-tight flex items-center gap-2 mb-6 px-1">
                <Activity size={18} className="text-slate-400" /> 分身状态大屏
            </h3>

            <div className="flex flex-col gap-4">
                {/* Stat Card 1 */}
                <div className="bg-white/60 border border-white/80 rounded-2xl p-4 shadow-sm">
                    <div className="text-xs text-slate-500 font-medium mb-1">AI Autonomy Rate</div>
                    <div className="text-3xl font-black text-slate-700">92.4<span className="text-lg text-slate-400">%</span></div>
                    <div className="mt-2 w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-echo-blue h-full w-[92.4%] rounded-full shadow-[0_0_10px_rgba(138,43,226,0.5)]"></div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 mt-1">昨日拦截 13 次非必要打扰</p>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-white/60 border border-white/80 rounded-2xl p-4 shadow-sm">
                    <div className="text-xs text-slate-500 font-medium mb-1">匹配度最高的星云探路</div>
                    <div className="flex items-center gap-3 mt-3">
                        <img src="https://ui-avatars.com/api/?name=Maya&background=d946ef&color=fff" className="w-10 h-10 rounded-full border border-pink-200" alt="user" />
                        <div>
                            <div className="font-bold text-slate-700 text-sm flex items-center gap-1">小雅 <span className="bg-green-100 text-green-700 text-[9px] px-1.5 py-0.5 rounded-md">88%</span></div>
                            <div className="text-xs text-slate-500 truncate w-32">共同探讨了科幻电影...</div>
                        </div>
                    </div>
                </div>

                {/* AI Traits */}
                <div className="bg-white/60 border border-white/80 rounded-2xl p-4 shadow-sm mt-2">
                    <div className="text-xs text-slate-500 font-medium mb-3">当前提纯的 Persona 标签</div>
                    <div className="flex flex-wrap gap-2">
                        {['理性乐观', '科幻迷', '极客精神', '慢热', '代码重构强迫症'].map(tag => (
                            <span key={tag} className="bg-slate-100 text-slate-600 text-[11px] px-2.5 py-1 rounded-lg border border-slate-200">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

            </div>

            <div className="mt-auto p-4 bg-gradient-to-br from-echo-blue/5 to-echo-orange/5 border border-slate-200/50 rounded-2xl text-center">
                <h4 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-echo-blue to-echo-orange text-sm mb-1">虚实之间</h4>
                <p className="text-xs text-slate-500">MVP v1.1 - 本地测试站</p>
            </div>
        </aside>
    );
};
