"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Contact {
  id: number;
  name: string;
  role: string;
  lastMsg: string;
  time: string;
  unread: number;
  initials: string;
  bg: string;
  online: boolean;
}

interface Message {
  id: number;
  from: "me" | "them";
  text: string;
  time: string;
}

const nowTime = () =>
  new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

const initialContacts: Contact[] = [
  { id: 1, name: "Sarah Johnson",  role: "Parent", lastMsg: "Thank you for the update on Omar's progress.", time: "2m ago",   unread: 2, initials: "SJ", bg: "bg-[#6BB4C1]", online: true  },
  { id: 2, name: "Ahmed Khalil",   role: "Parent", lastMsg: "Is there a make-up session this week?",        time: "1h ago",   unread: 1, initials: "AK", bg: "bg-[#4BBD97]", online: true  },
  { id: 3, name: "Fatima Nour",    role: "Parent", lastMsg: "Bilal enjoyed today's class!",                 time: "3h ago",   unread: 0, initials: "FN", bg: "bg-[#EFC358]", online: false },
  { id: 4, name: "Omar Rashid",    role: "Parent", lastMsg: "Can we schedule a parent meeting?",            time: "Yesterday",unread: 0, initials: "OR", bg: "bg-[#F26649]", online: false },
];

const initialThreads: Record<number, Message[]> = {
  1: [
    { id: 1, from: "them", text: "Hello! I wanted to ask about Omar's progress in the last module.", time: "10:00 AM" },
    { id: 2, from: "me",   text: "Hi Sarah! Omar is doing great — he completed 7 out of 10 lessons this week.", time: "10:05 AM" },
    { id: 3, from: "them", text: "Thank you for the update on Omar's progress.", time: "10:06 AM" },
  ],
  2: [
    { id: 1, from: "them", text: "Is there a make-up session this week?", time: "9:30 AM" },
  ],
  3: [
    { id: 1, from: "them", text: "Bilal enjoyed today's class!", time: "Yesterday" },
    { id: 2, from: "me",   text: "Glad to hear that! He was very engaged today.", time: "Yesterday" },
  ],
  4: [
    { id: 1, from: "them", text: "Can we schedule a parent meeting?", time: "Monday" },
  ],
};

export const TeacherMessages = () => {
  const [contacts, setContacts] = useState<Contact[]>(initialContacts);
  const [threads, setThreads]   = useState<Record<number, Message[]>>(initialThreads);
  const [selected, setSelected] = useState<number>(1);
  const [input, setInput]       = useState("");
  const [search, setSearch]     = useState("");

  const inputRef  = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom whenever the active thread changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [threads[selected], selected]);

  const selectContact = (id: number) => {
    setSelected(id);
    setContacts((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
    setTimeout(() => inputRef.current?.focus(), 50);
  };

  const sendMessage = () => {
    const text = input.trim();
    if (!text) return;

    const time = nowTime();
    const newMsg: Message = { id: Date.now(), from: "me", text, time };

    setThreads((prev) => ({
      ...prev,
      [selected]: [...(prev[selected] ?? []), newMsg],
    }));

    setContacts((prev) =>
      prev.map((c) =>
        c.id === selected ? { ...c, lastMsg: text, time: "Just now" } : c
      )
    );

    setInput("");
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const filtered = contacts.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const contact = contacts.find((c) => c.id === selected)!;
  const thread  = threads[selected] ?? [];
  const totalUnread = contacts.reduce((sum, c) => sum + c.unread, 0);

  return (
    <div className="font-['Nunito'] h-[calc(100vh-160px)] flex gap-4">

      {/* ── Contacts sidebar ── */}
      <div className="w-72 shrink-0 bg-white rounded-[24px] border border-slate-100 shadow-[0_8px_24px_rgba(6,85,103,0.03)] flex flex-col overflow-hidden">
        <div className="px-5 pt-5 pb-3 shrink-0">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[17px] font-black text-[#065567]">Messages</h2>
            {totalUnread > 0 && (
              <span className="h-5 px-2 rounded-full bg-[#10878B] text-white text-[10px] font-black flex items-center justify-center">
                {totalUnread}
              </span>
            )}
          </div>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts…"
              className="w-full h-9 bg-[#F8FAFC] rounded-full pl-8 pr-4 text-[13px] font-semibold text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/20 transition"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-0.5">
          {filtered.length === 0 ? (
            <p className="text-center text-[12px] font-semibold text-slate-400 py-8">No contacts found</p>
          ) : (
            filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => selectContact(c.id)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-colors ${
                  selected === c.id ? "bg-[#E6F2F4]" : "hover:bg-slate-50"
                }`}
              >
                {/* Avatar + online dot */}
                <div className="relative shrink-0">
                  <div className={`${c.bg} h-9 w-9 rounded-full flex items-center justify-center`}>
                    <span className="text-white text-[11px] font-black">{c.initials}</span>
                  </div>
                  {c.online && (
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#4BBD97] border-2 border-white" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-[13px] font-black text-[#065567] truncate">{c.name}</span>
                    <span className="text-[10px] font-semibold text-slate-400 shrink-0">{c.time}</span>
                  </div>
                  <p className="text-[11px] font-semibold text-slate-400 truncate mt-0.5">{c.lastMsg}</p>
                </div>

                {c.unread > 0 && (
                  <span className="shrink-0 h-5 w-5 rounded-full bg-[#10878B] text-white text-[10px] font-black flex items-center justify-center">
                    {c.unread}
                  </span>
                )}
              </button>
            ))
          )}
        </div>
      </div>

      {/* ── Chat window ── */}
      <div className="flex-1 bg-white rounded-[24px] border border-slate-100 shadow-[0_8px_24px_rgba(6,85,103,0.03)] flex flex-col overflow-hidden">

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-3 shrink-0">
          <div className="relative shrink-0">
            <div className={`${contact.bg} h-10 w-10 rounded-full flex items-center justify-center`}>
              <span className="text-white text-[11px] font-black">{contact.initials}</span>
            </div>
            {contact.online && (
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-[#4BBD97] border-2 border-white" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-[14px] font-black text-[#065567]">{contact.name}</p>
            <p className="text-[11px] font-semibold text-[#4A7D88]">
              {contact.role} · {contact.online ? "Online" : "Offline"}
            </p>
          </div>
        </div>

        {/* Message list */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {thread.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3">
              <div className="h-14 w-14 rounded-full bg-[#E6F2F4] flex items-center justify-center">
                <MessageSquare size={24} className="text-[#10878B]" />
              </div>
              <p className="text-[13px] font-bold text-slate-400">
                No messages yet. Start the conversation!
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {thread.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.18, ease: "easeOut" }}
                    className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
                  >
                    {/* "them" avatar */}
                    {msg.from === "them" && (
                      <div className={`${contact.bg} h-7 w-7 rounded-full flex items-center justify-center shrink-0 mr-2 mt-1`}>
                        <span className="text-white text-[9px] font-black">{contact.initials}</span>
                      </div>
                    )}

                    <div
                      className={`max-w-[68%] px-4 py-2.5 rounded-2xl text-[13px] font-semibold leading-relaxed ${
                        msg.from === "me"
                          ? "bg-[#10878B] text-white rounded-br-sm"
                          : "bg-slate-100 text-[#065567] rounded-bl-sm"
                      }`}
                    >
                      {msg.text}
                      <p className={`text-[10px] mt-1 text-right ${msg.from === "me" ? "text-white/60" : "text-slate-400"}`}>
                        {msg.time}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {/* Scroll anchor */}
              <div ref={bottomRef} />
            </div>
          )}
        </div>

        {/* Input bar */}
        <div className="px-6 py-4 border-t border-slate-100 flex items-center gap-3 shrink-0">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a message…"
            className="flex-1 h-11 bg-[#F8FAFC] rounded-full px-5 text-[13px] font-semibold text-[#065567] placeholder:text-slate-400 outline-none focus:ring-2 focus:ring-[#10878B]/20 transition"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim()}
            className="h-11 w-11 rounded-full bg-[#10878B] hover:bg-[#0c6b6e] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-white transition-colors shrink-0"
          >
            <Send size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
};
