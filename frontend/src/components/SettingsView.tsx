import React, { useState } from 'react';
import { Save, User } from 'lucide-react';

const API_URL = 'http://127.0.0.1:8000';

export const SettingsView: React.FC = () => {
    const [name, setName] = useState('极光初号机');
    const [traits, setTraits] = useState('理性乐观, 科幻迷, 慢热');
    const [status, setStatus] = useState('');

    const handleSave = async () => {
        try {
            setStatus('保存中...');
            const res = await fetch(`${API_URL}/profile/persona/init`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: name,
                    traits: traits.split(',').map(t => t.trim()),
                    tone: '温和谦逊' // Could be dynamic too
                }),
            });
            if (res.ok) setStatus('保存成功！你的分身性格已更新。');
            else setStatus('保存失败。');
        } catch (err) {
            console.error(err);
            setStatus('网络错误。');
        }

        setTimeout(() => setStatus(''), 3000);
    };

    return (
        <main className="flex-1 flex flex-col h-full shrink-0 min-w-0 relative z-10 p-6">
            <div className="glass-panel flex-1 flex flex-col overflow-hidden relative shadow-md p-8">
                <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <User className="text-echo-blue" />
                    分身唤醒室 (Settings)
                </h2>

                <div className="max-w-xl space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">分身代号 (Name)</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-echo-blue focus:ring-2 focus:ring-echo-blue/20 outline-none transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">底层性格标签 (Traits - 逗号分隔)</label>
                        <textarea
                            value={traits}
                            onChange={(e) => setTraits(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-echo-blue focus:ring-2 focus:ring-echo-blue/20 outline-none transition-all resize-none"
                            rows={3}
                        />
                        <p className="text-xs text-slate-400 mt-2">这些标签将成为大模型理解和模仿你的关键提示词组合。</p>
                    </div>

                    <button
                        onClick={handleSave}
                        className="flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-echo-blue text-white px-6 py-3 rounded-xl font-medium hover:shadow-lg hover:shadow-echo-blue/30 transition-all"
                    >
                        <Save size={18} />
                        保存 Persona 设定
                    </button>

                    {status && <p className="text-sm font-medium text-green-600 animate-pulse">{status}</p>}
                </div>
            </div>
        </main>
    );
};
