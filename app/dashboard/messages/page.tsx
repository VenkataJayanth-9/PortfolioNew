'use client';
import { useEffect, useState, useCallback } from 'react';
import { ContactMessage } from '@/lib/types';
import { format } from 'date-fns';

export default function DashboardMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const getToken = () => localStorage.getItem('admin_token') || '';

  const fetchMessages = useCallback(async () => {
    const res = await fetch('/api/contact', { headers: { Authorization: `Bearer ${getToken()}` } });
    const data = await res.json();
    setMessages(data.data || []);
    setLoading(false);
  }, []);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  const markRead = async (msg: ContactMessage) => {
    if (msg.read) return;
    await fetch(`/api/messages/${msg.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ read: true }),
    });
    setMessages((prev) => prev.map((m) => m.id === msg.id ? { ...m, read: true } : m));
  };

  const handleOpen = (msg: ContactMessage) => {
    setSelected(msg);
    markRead(msg);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    await fetch(`/api/messages/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` },
    });
    if (selected?.id === id) setSelected(null);
    fetchMessages();
  };

  const unread = messages.filter((m) => !m.read).length;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-display font-700 text-[#F0F0FF]">Messages</h1>
        <p className="text-[#505070] text-sm mt-1">
          {messages.length} total · {unread > 0 && <span className="text-[#FF3D7F]">{unread} unread</span>}
        </p>
      </div>

      <div className="flex gap-6 h-[calc(100vh-220px)] min-h-[400px]">
        {/* List */}
        <div className="w-full md:w-80 lg:w-96 flex-shrink-0 overflow-y-auto flex flex-col gap-2">
          {loading ? (
            [1,2,3].map((i) => <div key={i} className="card h-24 shimmer" />)
          ) : messages.length === 0 ? (
            <div className="text-center py-16 card flex-1 flex flex-col items-center justify-center">
              <div className="text-5xl mb-4">✉️</div>
              <p className="text-[#F0F0FF] font-display font-600 mb-1">No messages</p>
              <p className="text-[#505070] text-sm">Contact form submissions appear here</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                onClick={() => handleOpen(msg)}
                className={`card p-4 cursor-pointer transition-all ${
                  selected?.id === msg.id ? 'border-[#00D9FF]/40 bg-[#00D9FF]/5' : 'hover:border-[#2A2A50]'
                } ${!msg.read ? 'border-l-2 border-l-[#00D9FF]' : ''}`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    {!msg.read && <span className="w-2 h-2 rounded-full bg-[#00D9FF] flex-shrink-0" />}
                    <span className="font-display font-600 text-sm text-[#F0F0FF] truncate">{msg.name}</span>
                  </div>
                  <span className="text-xs text-[#505070] flex-shrink-0">{format(new Date(msg.createdAt), 'MMM d')}</span>
                </div>
                <p className="text-xs text-[#00D9FF] truncate mb-1">{msg.subject}</p>
                <p className="text-xs text-[#505070] truncate">{msg.message}</p>
              </div>
            ))
          )}
        </div>

        {/* Detail */}
        <div className="flex-1 hidden md:flex flex-col">
          {selected ? (
            <div className="card p-6 flex-1 overflow-y-auto">
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h2 className="font-display font-700 text-xl text-[#F0F0FF] mb-1">{selected.subject}</h2>
                  <div className="flex items-center gap-3 text-sm text-[#A0A0C0]">
                    <span className="font-medium">{selected.name}</span>
                    <span>·</span>
                    <a href={`mailto:${selected.email}`} className="text-[#00D9FF] hover:underline">{selected.email}</a>
                    <span>·</span>
                    <span>{format(new Date(selected.createdAt), 'MMMM d, yyyy · h:mm a')}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <a
                    href={`mailto:${selected.email}?subject=Re: ${selected.subject}`}
                    className="btn-secondary text-xs px-4 py-2"
                  >
                    Reply
                  </a>
                  <button
                    onClick={() => handleDelete(selected.id)}
                    className="px-4 py-2 text-xs rounded-lg border border-[#FF6B35]/30 text-[#FF6B35] hover:bg-[#FF6B35]/10 transition-all"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <div className="p-4 bg-[#0F0F1A] rounded-xl border border-[#1E1E35] text-[#A0A0C0] leading-relaxed whitespace-pre-wrap">
                {selected.message}
              </div>
            </div>
          ) : (
            <div className="card flex-1 flex items-center justify-center">
              <div className="text-center text-[#505070]">
                <div className="text-5xl mb-3">✉️</div>
                <p>Select a message to read</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
