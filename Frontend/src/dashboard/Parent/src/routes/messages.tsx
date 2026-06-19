import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { SiteLayout, PageHero, Section } from "../components/qabas/SiteLayout";
import { Card } from "../components/qabas/ui";
import { Send, Paperclip, Mic, Search, Check, CheckCheck, MessageCircle } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

type MessageStatus = "sending" | "sent" | "seen";

interface Message {
  id: string;
  from: "me" | "them";
  text: string;
  time: string;
  status?: MessageStatus;
}

interface Conversation {
  id: number;
  teacher: string;
  program: string;
  online: boolean;
  time: string;
  unread: number;
  messages: Message[];
}

// ─── Instant keyword replies ─────────────────────────────────────────────────

const INSTANT_RULES: { pattern: RegExp; replies: string[] }[] = [
  {
    pattern: /thank\s*you|thanks|merci|شكرا/i,
    replies: ["You're welcome! 😊", "Happy to help, always here for you!"],
  },
  {
    pattern: /i have a question|quick question/i,
    replies: ["Of course! We'll get back to you as soon as possible."],
  },
  {
    pattern: /can you explain|could you clarify/i,
    replies: ["Absolutely! Could you tell us a bit more?"],
  },
  {
    pattern: /in a minute|one moment|give me a sec/i,
    replies: ["Thanks for letting us know. We'll look into that for you."],
  },
  {
    pattern: /got it|received|acknowledged/i,
    replies: ["Great, thank you! 😊"],
  },
  {
    pattern: /next class|next session|upcoming lesson/i,
    replies: [
      "Great question! You can check it on the Schedule page 📅",
    ],
  },
];

function getInstantReply(message: string): string | null {
  for (const rule of INSTANT_RULES) {
    if (rule.pattern.test(message)) {
      return rule.replies[Math.floor(Math.random() * rule.replies.length)];
    }
  }
  return null;
}

// ─── AI reply ────────────────────────────────────────────────────────────────

async function fetchTeacherReply(
  teacher: string,
  program: string,
  history: Message[],
  userMessage: string
): Promise<string> {
  const historyText = history
    .slice(-6)
    .map((m) => `${m.from === "me" ? "Parent" : teacher}: ${m.text}`)
    .join("\n");

  const prompt = `You are ${teacher}, a dedicated and caring teacher who teaches "${program}" at an Islamic school. You are messaging with a student's parent.

Recent conversation history:
${historyText}

The parent just wrote: "${userMessage}"

Reply in English, naturally, briefly (1-3 sentences), in a professional and warm tone. Reply directly to the parent's message without introducing yourself. Be precise and relevant to what they wrote.`;

  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    const text = data.content?.find((b: { type: string }) => b.type === "text")?.text;
    return text?.trim() ?? "I'll get back to you as soon as possible, thank you!";
  } catch {
    return "I'll get back to you as soon as possible, thank you!";
  }
}

const QUICK_REPLIES = [
  "Thank you 🌸",
  "I have a question",
  "Could you explain?",
  "Got it!",
  "When is the next class?",
];

const initialConversations: Conversation[] = [
  {
    id: 1,
    teacher: "Ms. Slama",
    program: "Quran & Tajweed",
    online: true,
    time: "09:14",
    unread: 2,
    messages: [
      { id: "1-1", from: "them", text: "Hello! Your son recited Surah Al-Fatiha beautifully today. Congratulations!", time: "08:30" },
      { id: "1-2", from: "me", text: "Alhamdulillah, thank you so much Ms. Slama! He practices hard every evening.", time: "08:45", status: "seen" },
      { id: "1-3", from: "them", text: "It really shows. For the next session, please remind him to review the madd rules.", time: "09:14" },
    ],
  },
  {
    id: 2,
    teacher: "Mr. Benali",
    program: "Arabic Language",
    online: false,
    time: "Yesterday",
    unread: 0,
    messages: [
      { id: "2-1", from: "them", text: "Hello, tomorrow's class has been moved to 3:00 PM.", time: "Yesterday 17:20" },
      { id: "2-2", from: "me", text: "Thanks for the heads-up, we'll keep that in mind.", time: "Yesterday 17:35", status: "seen" },
    ],
  },
  {
    id: 3,
    teacher: "Ms. Ouafi",
    program: "Islamic Studies",
    online: true,
    time: "Mon",
    unread: 1,
    messages: [
      { id: "3-1", from: "them", text: "Your daughter submitted an excellent assignment on the pillars of Islam. Well done!", time: "Mon 10:00" },
    ],
  },
  {
    id: 4,
    teacher: "Mr. Zribi",
    program: "Fiqh",
    online: false,
    time: "Sun",
    unread: 0,
    messages: [
      { id: "4-1", from: "me", text: "Hello Mr. Zribi, do you have the test results yet?", time: "Sun 14:00", status: "seen" },
      { id: "4-2", from: "them", text: "Yes, your son scored 17/20. Excellent work!", time: "Sun 16:30" },
    ],
  },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function nowTime() {
  return new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function lastMessage(conv: Conversation) {
  return conv.messages[conv.messages.length - 1];
}

function avatarInitial(name: string) {
  return name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Avatar({ name, online, size = 44 }: { name: string; online?: boolean; size?: number }) {
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div
        className="rounded-full bg-beige grid place-items-center font-extrabold text-primary-dark"
        style={{ width: size, height: size, fontSize: size * 0.35 }}
      >
        {avatarInitial(name)}
      </div>
      {online && (
        <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white" />
      )}
    </div>
  );
}

function MessageStatusIcon({ status }: { status?: MessageStatus }) {
  if (!status) return null;
  if (status === "sending") return <Check className="w-3 h-3 opacity-50" />;
  if (status === "sent") return <Check className="w-3 h-3" />;
  return <CheckCheck className="w-3 h-3 text-blue-300" />;
}

function TypingIndicator({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 px-5 py-2">
      <div className="flex items-center gap-1 px-3 py-2 rounded-2xl rounded-bl-sm bg-white qabas-shadow">
        <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-bounce [animation-delay:0ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-bounce [animation-delay:150ms]" />
        <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-bounce [animation-delay:300ms]" />
      </div>
      <span className="text-[11px] text-muted-foreground">{name} is typing…</span>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────

export function Msgs() {
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState(1);
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");
  const [typingConvId, setTypingConvId] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const activeConv = conversations.find((c) => c.id === activeId)!;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv.messages, typingConvId]);

  const openConversation = useCallback((id: number) => {
    setActiveId(id);
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c))
    );
    inputRef.current?.focus();
  }, []);

  const sendMessage = useCallback(async () => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const conv = conversations.find((c) => c.id === activeId)!;
    const newMsgId = uid();
    const newMsg: Message = {
      id: newMsgId,
      from: "me",
      text: trimmed,
      time: nowTime(),
      status: "sending",
    };

    setText("");

    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeId
          ? { ...c, messages: [...c.messages, newMsg], time: nowTime() }
          : c
      )
    );

    setTimeout(() => {
      setConversations((prev) =>
        prev.map((c) =>
          c.id === activeId
            ? {
                ...c,
                messages: c.messages.map((m) =>
                  m.id === newMsgId ? { ...m, status: "sent" as MessageStatus } : m
                ),
              }
            : c
        )
      );
    }, 400);

    setTimeout(() => setTypingConvId(activeId), 800);

    const instant = getInstantReply(trimmed);
    if (instant !== null) {
      setTimeout(() => {
        const reply: Message = { id: uid(), from: "them", text: instant, time: nowTime() };
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== activeId) return c;
            const updated = c.messages.map((m) =>
              m.id === newMsgId ? { ...m, status: "seen" as MessageStatus } : m
            );
            return { ...c, messages: [...updated, reply], time: nowTime() };
          })
        );
        setTypingConvId(null);
      }, 900 + Math.random() * 400);
      return;
    }

    const replyText = await fetchTeacherReply(
      conv.teacher,
      conv.program,
      conv.messages,
      trimmed
    );

    const reply: Message = {
      id: uid(),
      from: "them",
      text: replyText,
      time: nowTime(),
    };

    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== activeId) return c;
        const updated = c.messages.map((m) =>
          m.id === newMsgId ? { ...m, status: "seen" as MessageStatus } : m
        );
        return { ...c, messages: [...updated, reply], time: nowTime() };
      })
    );

    setTypingConvId(null);
  }, [text, activeId, conversations]);

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  };

  const filteredConvs = conversations.filter(
    (c) =>
      c.teacher.toLowerCase().includes(search.toLowerCase()) ||
      c.program.toLowerCase().includes(search.toLowerCase())
  );

  const totalUnread = conversations.reduce((sum, c) => sum + c.unread, 0);

  return (
    <SiteLayout>
      {/* ── Hero ── */}
      <div
        style={{
          backgroundColor: "#CFE7E8",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          paddingTop: "56px",
          paddingBottom: "48px",
        }}
      >
        <div className="flex flex-col items-center justify-center text-center w-full gap-4">

          {/* Spark lines + Title */}
          <div className="relative inline-flex items-center justify-center">
            <div className="absolute top-[-7px] left-[-18px] pointer-events-none">
              <span className="absolute left-[0px]  top-[10px] h-[12px] w-[2.5px] rotate-[-70deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[5px]  top-[3px]  h-[12px] w-[2.5px] rotate-[-40deg] rounded-full bg-[#EFC358]" />
              <span className="absolute left-[12px] top-[0px]  h-[12px] w-[2.5px] rotate-[5deg]   rounded-full bg-[#EFC358]" />
            </div>
            <h1
              style={{
                fontFamily: "Nunito",
                fontWeight: 900,
                fontSize: "64px",
                lineHeight: "100%",
                letterSpacing: "0%",
                textAlign: "center",
                color: "#0B3C49",
                margin: 0,
                marginTop: 3,
              }}
            >
              Messages
            </h1>
          </div>

          {/* Subtitle */}
          <p
            style={{
              fontFamily: "Nunito",
              fontWeight: 800,
              fontSize: "28px",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              color: "#0B3C49",
              marginTop: "8px",
              marginBottom: "0px",
            }}
          >
            Stay close to your children's progress
          </p>

          {/* Button */}
          <div className="flex flex-wrap gap-6 mt-6 justify-center items-center">
            <Link
              to="/dashboard/parent/messages"
              className="flex items-center gap-2 no-underline hover:opacity-90 transition-opacity"
              style={{
                fontFamily: "Nunito",
                fontWeight: 700,
                fontSize: "19px",
                lineHeight: "120%",
                color: "#ffffff",
                backgroundColor: "#EFC358",
                borderRadius: "9999px",
                padding: "16px 40px",
                textDecoration: "none",
              }}
            >
              <MessageCircle className="w-5 h-5 text-white shrink-0" />
              Send a Message
            </Link>
          </div>
        </div>
      </div>

      {/* ── Chat section ── */}
      <Section>
        <Card className="!p-0 overflow-hidden">
          <div className="grid md:grid-cols-[320px_1fr] min-h-[600px]">

            {/* ── Sidebar ── */}
            <aside className="border-r border-border bg-mint/30 flex flex-col">
              <div className="p-4 border-b border-border bg-white">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search…"
                    className="w-full pl-9 pr-3 py-2.5 rounded-full bg-mint border-0 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                {totalUnread > 0 && (
                  <p className="text-[11px] text-muted-foreground mt-2 text-center">
                    {totalUnread} unread message{totalUnread > 1 ? "s" : ""}
                  </p>
                )}
              </div>

              <div className="overflow-y-auto flex-1">
                {filteredConvs.length === 0 ? (
                  <p className="text-center text-sm text-muted-foreground p-6">No results found</p>
                ) : (
                  filteredConvs.map((c) => {
                    const last = lastMessage(c);
                    const isActive = c.id === activeId;
                    const isTyping = typingConvId === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => openConversation(c.id)}
                        className={`w-full text-left flex items-start gap-3 p-4 hover:bg-white border-b border-border/40 transition-colors ${
                          isActive ? "bg-white" : ""
                        }`}
                      >
                        <Avatar name={c.teacher} online={c.online} size={44} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="font-extrabold text-sm text-primary-dark truncate">
                              {c.teacher}
                            </h4>
                            <span className="text-[10px] text-muted-foreground font-bold shrink-0">
                              {c.time}
                            </span>
                          </div>
                          <p className="text-[11px] text-coral font-bold">{c.program}</p>
                          <p className="text-xs text-foreground/60 truncate mt-0.5 italic">
                            {isTyping ? "typing…" : last?.text ?? ""}
                          </p>
                        </div>
                        {c.unread > 0 && (
                          <span className="bg-primary text-white text-[10px] font-extrabold rounded-full w-5 h-5 grid place-items-center shrink-0">
                            {c.unread}
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </aside>

            {/* ── Chat pane ── */}
            <div className="flex flex-col bg-white min-h-0">
              <div className="flex items-center gap-3 p-4 border-b border-border shrink-0">
                <Avatar name={activeConv.teacher} online={activeConv.online} size={44} />
                <div>
                  <h3 className="font-extrabold text-primary-dark">{activeConv.teacher}</h3>
                  <p className="text-xs text-muted-foreground">
                    {activeConv.program} · {activeConv.online ? "Online" : "Last seen recently"}
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2 bg-mint/20">
                {activeConv.messages.map((m, i) => {
                  const isMe = m.from === "me";
                  const isLastFromMe =
                    isMe &&
                    activeConv.messages
                      .slice(i + 1)
                      .every((n) => n.from !== "me");

                  return (
                    <div key={m.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                      <div
                        className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm ${
                          isMe
                            ? "bg-primary text-white rounded-br-sm"
                            : "bg-white text-foreground rounded-bl-sm qabas-shadow"
                        }`}
                      >
                        <p>{m.text}</p>
                        <div
                          className={`flex items-center gap-1 justify-end mt-1 ${
                            isMe ? "text-white/70" : "text-muted-foreground"
                          }`}
                        >
                          <span className="text-[10px]">{m.time}</span>
                          {isMe && isLastFromMe && <MessageStatusIcon status={m.status} />}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {typingConvId === activeId && (
                  <TypingIndicator name={activeConv.teacher} />
                )}

                <div ref={messagesEndRef} />
              </div>

              <div className="flex gap-2 px-3 py-2 overflow-x-auto border-t border-border/50 shrink-0">
                {QUICK_REPLIES.map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setText(q);
                      inputRef.current?.focus();
                    }}
                    className="shrink-0 px-3 py-1.5 rounded-full bg-mint text-primary-dark text-xs font-extrabold hover:bg-mint/70 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>

              <div className="p-3 border-t border-border bg-white shrink-0">
                <div className="flex items-center gap-2 bg-mint/50 rounded-full p-1.5">
                  <button className="w-9 h-9 grid place-items-center rounded-full hover:bg-white text-primary-dark transition-colors">
                    <Paperclip className="w-4 h-4" />
                  </button>
                  <input
                    ref={inputRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Write a message…"
                    className="flex-1 bg-transparent border-0 px-2 text-sm font-semibold focus:outline-none"
                  />
                  <button className="w-9 h-9 grid place-items-center rounded-full hover:bg-white text-primary-dark transition-colors">
                    <Mic className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => void sendMessage()}
                    disabled={!text.trim()}
                    className="w-10 h-10 grid place-items-center rounded-full bg-primary text-white hover:bg-primary-dark transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </Card>
      </Section>
    </SiteLayout>
  );
}