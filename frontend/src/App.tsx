import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';

import { Sidebar } from './components/Sidebar';
import { StatsPanel } from './components/StatsPanel';
import { ChatView, type Message } from './components/ChatView';
import { SettingsView } from './components/SettingsView';
import { DashboardView } from './components/DashboardView';
import { NebulaView } from './components/NebulaView';
import { NetworkView } from './components/NetworkView';

const API_URL = 'http://127.0.0.1:8000';
const SSE_URL = `${API_URL}/api/v1/events`;

function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [takeover, setTakeover] = useState(false);
  const [activeTab, setActiveTab] = useState('messages');
  const [connected, setConnected] = useState(false);

  // ─── SSE Real-time Connection (replaces polling) ───────────────
  useEffect(() => {
    let es: EventSource | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const connect = () => {
      es = new EventSource(SSE_URL);

      es.onopen = () => {
        setConnected(true);
        console.log('[SSE] Connected');
      };

      es.onmessage = (event) => {
        try {
          const parsed = JSON.parse(event.data);
          const { type, data } = parsed;

          if (type === 'init') {
            setMessages(data.messages ?? []);
            setTakeover(data.takeover_mode ?? false);
          } else if (type === 'new_message') {
            setMessages(prev => {
              // Deduplicate by id
              const exists = prev.some(m => m.id === data.id);
              return exists ? prev : [...prev, data];
            });
          } else if (type === 'takeover_changed') {
            setTakeover(data.active);
          } else if (type === 'persona_updated') {
            // persona update — StatsPanel could consume via context later
          }
        } catch (e) {
          console.warn('[SSE] Parse error:', e);
        }
      };

      es.onerror = () => {
        setConnected(false);
        console.warn('[SSE] Disconnected, retrying in 3s...');
        es?.close();
        retryTimer = setTimeout(connect, 3000);
      };
    };

    connect();

    return () => {
      es?.close();
      if (retryTimer) clearTimeout(retryTimer);
    };
  }, []);

  // ─── Actions ──────────────────────────────────────────────────

  const toggleTakeover = useCallback(async () => {
    try {
      await fetch(`${API_URL}/api/v1/chat/takeover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ active: !takeover }),
      });
      // State update comes via SSE — no need to setTakeover here
    } catch (err) {
      console.error(err);
    }
  }, [takeover]);

  const sendMessage = useCallback(async () => {
    if (!inputText.trim()) return;
    const msg = inputText;
    setInputText('');

    // Optimistic UI: show user message immediately
    const optimisticMsg: Message = {
      id: Date.now(),
      role: 'user',
      content: msg,
      timestamp: Date.now() / 1000,
      source: 'human',
    };
    setMessages(prev => [...prev, optimisticMsg]);

    try {
      await fetch(`${API_URL}/api/v1/chat/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: msg, role: 'user' }),
      });
      // AI reply will arrive via SSE automatically
    } catch (err) {
      console.error(err);
    }
  }, [inputText]);

  // ─── View Router ──────────────────────────────────────────────

  const renderContent = () => {
    switch (activeTab) {
      case 'messages':
        return (
          <ChatView
            messages={messages}
            takeover={takeover}
            inputText={inputText}
            setInputText={setInputText}
            sendMessage={sendMessage}
            toggleTakeover={toggleTakeover}
            connected={connected}
          />
        );
      case 'settings':
        return <SettingsView />;
      case 'dashboard':
        return <DashboardView />;
      case 'nebula':
        return <NebulaView />;
      case 'network':
        return <NetworkView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen w-full relative overflow-hidden font-sans p-4 gap-6">

      {/* Background Floaters */}
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, 5, 0] }}
        transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
        className="absolute top-10 left-20 w-64 h-64 bg-echo-blue/5 rounded-full blur-3xl -z-10"
      />
      <motion.div
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }}
        className="absolute bottom-20 right-30 w-80 h-80 bg-echo-orange/5 rounded-full blur-3xl -z-10"
      />

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      {renderContent()}
      <StatsPanel />
    </div>
  );
}

export default App;
