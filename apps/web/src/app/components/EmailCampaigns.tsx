import { useState } from "react";
import {
  Plus,
  Search,
  Send,
  MousePointer,
  MailOpen,
  MoreHorizontal,
  X,
  ChevronRight,
  FileText,
  Clock,
  CheckCircle2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const CAMPAIGNS = [
  { id: 1, name: "June Newsletter", subject: "What's new at NexusCRM this June", segment: "All Contacts", sent: 4128, opened: 1946, clicked: 412, bounced: 38, openRate: "47.2%", clickRate: "10.0%", status: "sent", date: "Jun 5, 2026" },
  { id: 2, name: "Hackathon Invite", subject: "You're invited: Tech Hackathon 2026", segment: "Hackathon 2026", sent: 1200, opened: 742, clicked: 318, bounced: 12, openRate: "61.8%", clickRate: "26.5%", status: "sent", date: "Jun 3, 2026" },
  { id: 3, name: "Welcome Series #1", subject: "Welcome to our community!", segment: "New Contacts", sent: 341, opened: 228, clicked: 89, bounced: 5, openRate: "66.9%", clickRate: "26.1%", status: "sent", date: "Jun 1, 2026" },
  { id: 4, name: "Partner Spotlight", subject: "Spotlight: Our amazing partners", segment: "Active Partners", sent: 420, opened: 198, clicked: 67, bounced: 8, openRate: "47.1%", clickRate: "15.9%", status: "sent", date: "May 28, 2026" },
  { id: 5, name: "July Newsletter", subject: "Upcoming events and news", segment: "All Contacts", sent: 0, opened: 0, clicked: 0, bounced: 0, openRate: "—", clickRate: "—", status: "draft", date: "Scheduled: Jul 1, 2026" },
  { id: 6, name: "Alumni Reconnect", subject: "We miss you! Here's what you've missed", segment: "Alumni Network", sent: 0, opened: 0, clicked: 0, bounced: 0, openRate: "—", clickRate: "—", status: "scheduled", date: "Jun 15, 2026" },
];

const TEMPLATES = [
  { id: 1, name: "Newsletter", desc: "Monthly newsletter layout with sections" },
  { id: 2, name: "Announcement", desc: "Clean single-column announcement" },
  { id: 3, name: "Event Invite", desc: "Event invitation with RSVP button" },
  { id: 4, name: "Welcome", desc: "Onboarding welcome email" },
  { id: 5, name: "Blank", desc: "Start from scratch" },
];

const statusConfig: Record<string, { label: string; icon: LucideIcon; className: string }> = {
  sent: { label: "Sent", icon: CheckCircle2, className: "bg-secondary text-primary" },
  draft: { label: "Draft", icon: FileText, className: "bg-muted text-muted-foreground" },
  scheduled: { label: "Scheduled", icon: Clock, className: "bg-amber-50 text-amber-600" },
};

function ComposeModal({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<"template" | "compose">("template");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [segment, setSegment] = useState("All Contacts");
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-card w-full max-w-2xl rounded-xl border border-border shadow-xl max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border flex-shrink-0">
          <h2 className="text-foreground">{step === "template" ? "Choose a Template" : "Compose Email"}</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
        </div>

        {step === "template" ? (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <p className="text-sm text-muted-foreground mb-4">Start with a template or a blank canvas.</p>
              <div className="grid grid-cols-2 gap-3">
                {TEMPLATES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelected(t.id)}
                    className={`text-left px-4 py-3.5 rounded-xl border-2 transition-colors ${selected === t.id ? "border-primary bg-secondary" : "border-border hover:border-primary/30"}`}
                  >
                    <div className="w-full h-20 rounded-lg bg-muted mb-3 flex items-center justify-center text-muted-foreground">
                      <FileText size={24} />
                    </div>
                    <p className="text-sm font-medium text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-border flex-shrink-0">
              <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground rounded-lg border border-border hover:bg-muted transition-colors">Cancel</button>
              <button onClick={() => setStep("compose")} disabled={!selected} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center gap-2">
                Continue <ChevronRight size={14} />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Campaign Name</label>
                <input placeholder="e.g. July Newsletter" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Subject Line</label>
                <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Write a compelling subject..." className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Recipient Segment</label>
                <select value={segment} onChange={(e) => setSegment(e.target.value)} className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:border-primary">
                  <option>All Contacts</option>
                  <option>UWI Students</option>
                  <option>Hackathon 2026</option>
                  <option>Active Partners</option>
                  <option>Alumni Network</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email Body</label>
                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  rows={8}
                  placeholder="Write your email content here..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary resize-none"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-border flex-shrink-0">
              <button onClick={() => setStep("template")} className="px-4 py-2 text-sm font-medium text-foreground rounded-lg border border-border hover:bg-muted transition-colors">Back</button>
              <button className="px-4 py-2 text-sm font-medium text-foreground rounded-lg border border-border hover:bg-muted transition-colors">Save Draft</button>
              <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                <Send size={14} /> Send Now
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export function EmailCampaigns() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [showCompose, setShowCompose] = useState(false);

  const filtered = CAMPAIGNS.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q);
    const matchStatus = filter === "all" || c.status === filter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-foreground">Email Campaigns</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Create, send, and track your email campaigns</p>
          </div>
          <button onClick={() => setShowCompose(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            <Plus size={14} /> Create Campaign
          </button>
        </div>

        {/* Summary stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {[
            { label: "Total Campaigns", value: CAMPAIGNS.length, icon: Send, color: "#09825d" },
            { label: "Avg Open Rate", value: "55.8%", icon: MailOpen, color: "#3b82f6" },
            { label: "Avg Click Rate", value: "19.6%", icon: MousePointer, color: "#f59e0b" },
            { label: "Total Delivered", value: "6,089", icon: CheckCircle2, color: "#8b5cf6" },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-card rounded-xl border border-border p-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: color + "18" }}>
                  <Icon size={16} style={{ color }} />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="font-semibold text-foreground">{value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search campaigns..." className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-colors" />
          </div>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {["all", "sent", "draft", "scheduled"].map((s) => (
              <button key={s} onClick={() => setFilter(s)} className={`px-3 py-2 text-sm font-medium capitalize transition-colors ${filter === s ? "bg-primary text-white" : "bg-card text-muted-foreground hover:bg-muted"}`}>{s}</button>
            ))}
          </div>
        </div>

        {/* Campaigns Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Campaign</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Segment</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Sent</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Open Rate</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Click Rate</th>
                <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="px-5 py-3 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((c) => {
                const { label, icon: Icon, className } = statusConfig[c.status];
                return (
                  <tr key={c.id} className="group hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-foreground">{c.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 truncate max-w-[200px]">{c.subject}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{c.date}</p>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="text-xs bg-muted px-2 py-1 rounded-full text-muted-foreground">{c.segment}</span>
                    </td>
                    <td className="px-5 py-4 text-right text-sm text-foreground hidden lg:table-cell">{c.sent > 0 ? c.sent.toLocaleString() : "—"}</td>
                    <td className="px-5 py-4 text-right hidden lg:table-cell">
                      <span className={`text-sm font-medium ${c.status === "sent" ? "text-primary" : "text-muted-foreground"}`}>{c.openRate}</span>
                    </td>
                    <td className="px-5 py-4 text-right hidden lg:table-cell">
                      <span className="text-sm font-medium text-foreground">{c.clickRate}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${className}`}>
                        <Icon size={11} />
                        {label}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-all">
                        <MoreHorizontal size={15} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showCompose && <ComposeModal onClose={() => setShowCompose(false)} />}
    </div>
  );
}
