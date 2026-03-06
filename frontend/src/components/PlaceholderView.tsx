import React from 'react';
import { LayoutDashboard, Activity, Users } from 'lucide-react';

export const PlaceholderView: React.FC<{ title: string, icon: any }> = ({ title, icon: Icon }) => (
    <main className="flex-1 flex flex-col h-full shrink-0 min-w-0 relative z-10 p-6">
        <div className="glass-panel flex-1 flex flex-col overflow-hidden relative shadow-md p-8 items-center justify-center text-slate-400">
            <Icon size={64} className="mb-6 opacity-50" />
            <h2 className="text-2xl font-bold">{title} 模块开发中...</h2>
            <p className="mt-2 text-sm">此特性计划在下一个 Milestone 释放</p>
        </div>
    </main>
);
