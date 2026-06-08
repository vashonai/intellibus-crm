import { useState } from "react";
import { Plus, Search, Send, MessageSquare, CheckCircle2, XCircle, Clock, MoreHorizontal, X } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const MESSAGES = [
  { id: 1, to: "Hackathon 2026", message: "Reminder: Tech Hackathon starts tomorrow at 9AM. See you there! – NexusCRM", sent: 312, delivered: 306, failed: 6, deliveryRate: "98.1%", status: "delivered", date: "Jun 4, 2026 8:00 AM" },
  { id: 2, to: "UWI Students", message: "Applications for the Summer Internship Program are now open. Apply at nexus.tt/internship", sent: 1840, delivered: 1810, failed: 30, deliveryRate: "98.4%", status: "delivered", date: "Jun 2, 2026 10:30 AM" },
  { id: 3, to: "Active Partners", message: "Partner Portal update: new reporting features are now live. Login to check them out.", sent: 420, delivered: 415, failed: 5, deliveryRate: "98.8%", status: "delivered", date: "May 30, 2026 2:00 PM" },
  { id: 4, to: "Kingston Contacts", message: "Event: Community Tech Talk this Friday at Innovation Hub, Kingston. Free entry!", sent: 680, delivered: 0, failed: 0, deliveryRate: "—", status: "scheduled", date: "Jun 10, 2026 9:00 AM" },
  { id: 5, to: "Alumni Network", message: "Annual Alumni Reunion is approaching. Save the date: July 20, 2026.", sent: 0, delivered: 0, failed: 0, deliveryRate: "—", status: "draft", date: "Draft" },
];

const CONVERSATIONS = [
  { name: "Jordan Williams", phone: "+1 868-555-0101", lastMsg: "Thanks! See you there.", time: "2h ago", unread: 0 },
  { name: "Kezia Thompson", phone: "+1 868-555-0102", lastMsg: "Can I get more info about the program?", time: "5h ago", unread: 2 },
  { name: "Marcus Reid", phone: "+1 876-555-0103", lastMsg: "Received, thank you.", time: "1d ago", unread: 0 },
  { name: "Devon Clarke", phone: "+1 868-555-0105", lastMsg: "Is there a zoom link available?", time: "2d ago", unread: 1 },
];

const statusConfig: Record<string, { label: string; icon: LucideIcon; className: string }> = {
  delivered: { label: "Delivered", icon: CheckCircle2, className: "bg-secondary text-primary" },
  scheduled: { label: "Scheduled", icon: Clock, className: "bg-amber-50 text-amber-600" },
  draft: { label: "Draft", icon: MessageSquare, className: "bg-muted text-muted-foreground" },
  failed: { label: "Failed", icon: XCircle, className: "bg-red-50 text-destructive" },
};

function ComposeModal({ onClose }: { onClose: () => void }) {
  const [message, setMessage] = useState("");
  const maxChars = 160;
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-card w-full max-w-lg rounded-xl border border-border shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-foreground">New SMS Campaign</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Campaign Name</label>
            <input placeholder="e.g. Event Reminder" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Recipients</label>
            <select className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:border-primary">
              <option>All Contacts</option>
              <option>UWI Students</option>
              <option>Hackathon 2026</option>
              <option>Active Partners</option>
              <option>Kingston Contacts</option>
              <option>Alumni Network</option>
            </select>
          </div>
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-sm font-medium text-foreground">Message</label>
              <span className={`text-xs ${message.length > maxChars ? "text-destructive" : "text-muted-foreground"}`}>{message.length}/{maxChars}</span>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder="Type your SMS message here..."
              className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary resize-none"
            />
            <p className="text-xs text-muted-foreground mt-1">Estimated cost: {Math.ceil(message.length / 160)} SMS × recipients</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Send Time</label>
            <div className="flex gap-3">
              <button className="flex-1 px-3 py-2 text-sm font-medium rounded-lg border-2 border-primary bg-secondary text-primary">Send Now</button>
              <button className="flex-1 px-3 py-2 text-sm font-medium rounded-lg border border-border text-muted-foreground hover:bg-muted transition-colors">Schedule</button>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground rounded-lg border border-border hover:bg-muted transition-colors">Cancel</button>
          <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            <Send size={14} /> Send SMS
          </button>
        </div>
      </div>
    </div>
  );
}

export function SMS() {
  const [activeTab, setActiveTab] = useState<"campaigns" | "inbox">("campaigns");
  const [showCompose, setShowCompose] = useState(false);
  const [selectedConv, setSelectedConv] = useState(0);

  const conv = CONVERSATIONS[selectedConv];

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-foreground">SMS</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Send and track SMS messages via Twilio</p>
          </div>
          <button onClick={() => setShowCompose(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            <Plus size={14} /> New SMS Campaign
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total SMS Sent", value: "2,841" },
            { label: "Avg Delivery Rate", value: "98.4%" },
            { label: "Replies Received", value: "127" },
          ].map(({ label, value }) => (
            <div key={label} className="bg-card rounded-xl border border-border px-5 py-4">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-semibold text-foreground mt-1">{value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border mb-5">
          {(["campaigns", "inbox"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium capitalize border-b-2 transition-colors ${activeTab === tab ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
            >
              {tab === "inbox" ? "Inbox / Replies" : "Campaigns"}
            </button>
          ))}
        </div>

        {activeTab === "campaigns" ? (
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Campaign</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Sent</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Delivered</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Failed</th>
                  <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Rate</th>
                  <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                  <th className="w-10" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MESSAGES.map((m) => {
                  const { label, icon: Icon, className } = statusConfig[m.status];
                  return (
                    <tr key={m.id} className="group hover:bg-muted/30 transition-colors">
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-foreground">To: {m.to}</p>
                        <p className="text-xs text-muted-foreground mt-0.5 max-w-xs truncate">{m.message}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{m.date}</p>
                      </td>
                      <td className="px-5 py-4 text-right text-sm text-foreground hidden md:table-cell">{m.sent > 0 ? m.sent.toLocaleString() : "—"}</td>
                      <td className="px-5 py-4 text-right text-sm text-primary hidden lg:table-cell">{m.delivered > 0 ? m.delivered.toLocaleString() : "—"}</td>
                      <td className="px-5 py-4 text-right text-sm text-destructive hidden lg:table-cell">{m.failed > 0 ? m.failed : "—"}</td>
                      <td className="px-5 py-4 text-right text-sm font-medium hidden lg:table-cell">{m.deliveryRate}</td>
                      <td className="px-5 py-4">
                        <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${className}`}>
                          <Icon size={11} />
                          {label}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-muted text-muted-foreground"><MoreHorizontal size={15} /></button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="bg-card rounded-xl border border-border overflow-hidden flex" style={{ height: 480 }}>
            {/* Contact list */}
            <div className="w-64 border-r border-border flex flex-col flex-shrink-0">
              <div className="p-3 border-b border-border">
                <div className="relative">
                  <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input placeholder="Search..." className="w-full pl-8 pr-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-border">
                {CONVERSATIONS.map((c, i) => (
                  <button key={i} onClick={() => setSelectedConv(i)} className={`w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors ${selectedConv === i ? "bg-secondary" : ""}`}>
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0">
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                          <span className="text-xs text-muted-foreground ml-1 flex-shrink-0">{c.time}</span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{c.lastMsg}</p>
                      </div>
                      {c.unread > 0 && <span className="w-4 h-4 rounded-full bg-primary text-white text-xs flex items-center justify-center flex-shrink-0">{c.unread}</span>}
                    </div>
                  </button>
                ))}
              </div>
            </div>
            {/* Chat area */}
            <div className="flex-1 flex flex-col">
              <div className="px-5 py-3.5 border-b border-border flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-xs font-semibold">
                  {conv.name.split(" ").map((n: string) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{conv.name}</p>
                  <p className="text-xs text-muted-foreground">{conv.phone}</p>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                <div className="flex justify-start">
                  <div className="max-w-xs bg-muted rounded-2xl rounded-tl-none px-4 py-2.5 text-sm text-foreground">
                    Hi, I got your message about the hackathon. What time does registration close?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-xs bg-primary rounded-2xl rounded-tr-none px-4 py-2.5 text-sm text-white">
                    Registration closes at 8PM on June 9th. You can register at hackathon.nexus.tt
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="max-w-xs bg-muted rounded-2xl rounded-tl-none px-4 py-2.5 text-sm text-foreground">
                    {conv.lastMsg}
                  </div>
                </div>
              </div>
              <div className="p-3 border-t border-border flex gap-2">
                <input placeholder="Type a reply..." className="flex-1 px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
                <button className="p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                  <Send size={16} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showCompose && <ComposeModal onClose={() => setShowCompose(false)} />}
    </div>
  );
}
