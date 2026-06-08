import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, ChevronRight, RotateCcw } from "lucide-react";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const SUGGESTED = [
  "How many contacts do we have in total?",
  "Which segment has the highest engagement?",
  "Show me contacts from UWI",
  "What was the open rate for the Hackathon email?",
  "How many new contacts were added this month?",
  "Who are our most engaged contacts?",
];

const RESPONSES: Record<string, string> = {
  default: "I can help you query your CRM data. Try asking about contacts, segments, campaigns, or engagement metrics.",
  "how many contacts": "You currently have **4,128 total contacts** in the CRM. Of these:\n- **3,841** are active\n- **287** are inactive\n\nYou added **728 new contacts** this month, which is a **+12.4% increase** compared to last month.",
  "highest engagement": "The **Hackathon 2026** segment currently has the highest engagement:\n- **61.8% open rate** (campaign avg: 55.8%)\n- **26.5% click-through rate**\n- 312 contacts in the segment\n\nThe **Welcome Series** also performs strongly with a 66.9% open rate.",
  "contacts from uwi": "Found **1,840 contacts** from the University of the West Indies (UWI). Here's a breakdown by program:\n- Computer Science: 412\n- Medicine: 318\n- Law: 215\n- Engineering: 198\n- Other programs: 697\n\nWould you like to send a campaign to all UWI contacts?",
  "open rate for the hackathon": "The **Hackathon Invite** email campaign had:\n- **61.8% open rate** (industry avg: ~25%)\n- **26.5% click-through rate**\n- **1.0% bounce rate**\n- 1,200 recipients, 742 opens, 318 clicks\n\nThis was one of your best-performing campaigns!",
  "new contacts this month": "In **June 2026**, you added **728 new contacts** to the CRM — a **+12.4% increase** from May (which had 500 new contacts).\n\nTop sources this month:\n- Hackathon registration: 312\n- Website form: 218\n- CSV import: 198",
  "most engaged contacts": "Your top 5 most engaged contacts based on email opens and clicks:\n\n1. **Jordan Williams** (UWI) — 24 opens, 12 clicks\n2. **Devon Clarke** (Tech Hub) — 21 opens, 10 clicks\n3. **Priya Rampersad** (UTT) — 19 opens, 8 clicks\n4. **Andre Joseph** (GORTT) — 17 opens, 7 clicks\n5. **Marcus Reid** (NCB) — 15 opens, 6 clicks",
};

function getResponse(query: string): string {
  const q = query.toLowerCase();
  for (const [key, val] of Object.entries(RESPONSES)) {
    if (key !== "default" && q.includes(key)) return val;
  }
  return RESPONSES.default;
}

function formatContent(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    if (line.startsWith("- ")) {
      return <li key={i} className="ml-4 list-disc">{formatInline(line.slice(2))}</li>;
    }
    if (/^\d+\./.test(line)) {
      return <li key={i} className="ml-4 list-decimal">{formatInline(line.replace(/^\d+\.\s*/, ""))}</li>;
    }
    return <p key={i} className={line === "" ? "mt-1" : ""}>{formatInline(line)}</p>;
  });
}

function formatInline(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") ? <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong> : part
  );
}

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: "assistant",
      content: "Hi! I'm your AI CRM assistant. Ask me anything about your contacts, campaigns, or engagement data — in plain English.",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { id: Date.now(), role: "user", content: text.trim(), timestamp: new Date() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      const reply: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: getResponse(text),
        timestamp: new Date(),
      };
      setMessages((m) => [...m, reply]);
      setLoading(false);
    }, 900);
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); }
  };

  const reset = () => {
    setMessages([{ id: 0, role: "assistant", content: "Hi! I'm your AI CRM assistant. Ask me anything about your contacts, campaigns, or engagement data — in plain English.", timestamp: new Date() }]);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <div className="max-w-3xl w-full mx-auto flex flex-col flex-1 px-6 py-6 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Sparkles size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-foreground">AI Assistant</h1>
              <p className="text-sm text-muted-foreground">Ask questions about your CRM data in plain English</p>
            </div>
          </div>
          <button onClick={reset} className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-border text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
            <RotateCcw size={13} /> Reset
          </button>
        </div>

        {/* Chat */}
        <div className="flex-1 overflow-y-auto space-y-4 pr-1">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Bot size={15} className="text-white" />
                </div>
              )}
              <div
                className={`max-w-lg rounded-2xl px-4 py-3 text-sm leading-relaxed space-y-0.5 ${
                  msg.role === "user"
                    ? "bg-primary text-white rounded-tr-none"
                    : "bg-card border border-border text-foreground rounded-tl-none"
                }`}
              >
                {msg.role === "assistant" ? (
                  <div className="space-y-0.5">{formatContent(msg.content)}</div>
                ) : (
                  <p>{msg.content}</p>
                )}
                <p className={`text-xs mt-1.5 ${msg.role === "user" ? "text-white/60" : "text-muted-foreground"}`}>
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <User size={15} className="text-primary" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
                <Bot size={15} className="text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl rounded-tl-none px-4 py-3 flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        {messages.length <= 1 && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            {SUGGESTED.map((s) => (
              <button
                key={s}
                onClick={() => sendMessage(s)}
                className="flex items-center justify-between gap-2 px-3 py-2.5 text-left text-sm text-foreground bg-card rounded-xl border border-border hover:border-primary hover:bg-secondary transition-colors group"
              >
                <span className="line-clamp-1">{s}</span>
                <ChevronRight size={13} className="text-muted-foreground group-hover:text-primary flex-shrink-0 transition-colors" />
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask anything about your CRM data..."
            className="flex-1 px-4 py-3 text-sm rounded-xl border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-colors"
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || loading}
            className="p-3 bg-primary text-white rounded-xl hover:bg-primary/90 disabled:opacity-50 transition-colors"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
