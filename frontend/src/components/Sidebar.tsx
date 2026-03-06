import React from 'react';
import { LayoutDashboard, MessageSquare, Activity, Users, Settings, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: '概览 (Dashboard)' },
    { id: 'messages', icon: MessageSquare, label: '社交代理 (Chat)' },
    { id: 'nebula', icon: Activity, label: '星云 (Nebula)' },
    { id: 'network', icon: Users, label: '关系 (Network)' },
    { id: 'settings', icon: Settings, label: '设置 (Settings)' },
];

interface SidebarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
    return (
        <aside className="w-64 glass-panel flex flex-col p-6 sticky h-full z-10 shrink-0 shadow-lg">
            <div className="flex items-center gap-3 mb-10">
                <motion.img
                    src="/logo.png"
                    alt="ECHO Logo"
                    className="w-12 h-12 rounded-xl object-contain drop-shadow-md bg-white border border-slate-100"
                    whileHover={{ scale: 1.05, rotate: -5 }}
                />
                <div>
                    <h1 className="text-xl font-black tracking-tight text-slate-800 bg-clip-text text-transparent bg-gradient-to-r from-echo-blue to-purple-600">虚话 ECHO</h1>
                    <p className="text-[10px] text-slate-400 font-medium uppercase tracking-widest mt-0.5">社交无界</p>
                </div>
            </div>

            <nav className="flex-1 flex flex-col gap-2">
                {navItems.map(item => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center gap-3 px-4 py-3 rounded-2xl w-full text-left transition-all duration-300 font-medium text-[15px]
              ${activeTab === item.id
                                ? 'bg-slate-800 text-white shadow-md'
                                : 'text-slate-500 hover:bg-slate-200/50 hover:text-slate-800'}`}
                    >
                        <item.icon size={18} />
                        {item.label}
                    </button>
                ))}
            </nav>

            <div className="mt-auto flex items-center gap-3 p-3 bg-slate-100/50 rounded-2xl border border-slate-200/50">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm shrink-0">
                    <img src={`https://ui-avatars.com/api/?name=User&background=F4F4F5&color=1E293B`} alt="avatar" />
                </div>
                <div className="flex-1 overflow-hidden">
                    <h4 className="text-sm font-bold text-slate-800 truncate">测试用户</h4>
                    <p className="text-xs text-slate-500 truncate mt-0.5">ID: echo_dev_01</p>
                </div>
                <button className="text-slate-400 hover:text-slate-800 p-1">
                    <LogOut size={16} />
                </button>
            </div>
        </aside>
    );
};
