import {
  Users,
  Mail,
  MessageSquare,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  UserPlus,
  Send,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const contactGrowth = [
  { month: "Jan", contacts: 1200 },
  { month: "Feb", contacts: 1850 },
  { month: "Mar", contacts: 2300 },
  { month: "Apr", contacts: 2900 },
  { month: "May", contacts: 3400 },
  { month: "Jun", contacts: 4100 },
];

const emailMetrics = [
  { month: "Jan", sent: 3200, opened: 1100 },
  { month: "Feb", sent: 4800, opened: 1900 },
  { month: "Mar", sent: 5100, opened: 2200 },
  { month: "Apr", sent: 6200, opened: 2800 },
  { month: "May", sent: 5800, opened: 2500 },
  { month: "Jun", sent: 7100, opened: 3300 },
];

const segmentData = [
  { name: "Students", value: 1840, color: "#09825d" },
  { name: "Professionals", value: 1120, color: "#34d399" },
  { name: "Partners", value: 680, color: "#3b82f6" },
  { name: "Alumni", value: 460, color: "#f59e0b" },
];

const recentContacts = [
  { name: "Jordan Williams", email: "j.williams@uwi.edu", institution: "UWI", date: "Jun 7, 2026", status: "active" },
  { name: "Kezia Thompson", email: "kezia.t@gmail.com", institution: "UTT", date: "Jun 7, 2026", status: "active" },
  { name: "Marcus Reid", email: "mreid@company.com", institution: "NCB", date: "Jun 6, 2026", status: "active" },
  { name: "Alana Brown", email: "alana.b@uwi.edu", institution: "UWI", date: "Jun 6, 2026", status: "inactive" },
  { name: "Devon Clarke", email: "dclarke@tech.tt", institution: "Tech Hub", date: "Jun 5, 2026", status: "active" },
];

interface Campaign {
  name: string;
  type: string;
  sent: number;
  opened?: string;
  delivered?: string;
  date: string;
  status: string;
}

const recentCampaigns: Campaign[] = [
  { name: "June Newsletter", type: "Email", sent: 2841, opened: "47.2%", date: "Jun 5, 2026", status: "sent" },
  { name: "Hackathon Invite", type: "Email", sent: 1200, opened: "61.8%", date: "Jun 3, 2026", status: "sent" },
  { name: "Event Reminder", type: "SMS", sent: 540, delivered: "98.1%", date: "Jun 1, 2026", status: "sent" },
];

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  icon: LucideIcon;
  color: string;
}

function StatCard({ label, value, change, positive, icon: Icon, color }: StatCardProps) {
  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center`} style={{ backgroundColor: color + "18" }}>
          <Icon size={18} style={{ color }} />
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1.5">
        {positive ? (
          <ArrowUpRight size={14} className="text-primary" />
        ) : (
          <ArrowDownRight size={14} className="text-destructive" />
        )}
        <span className={`text-xs font-medium ${positive ? "text-primary" : "text-destructive"}`}>{change}</span>
        <span className="text-xs text-muted-foreground">vs last month</span>
      </div>
    </div>
  );
}

export function Dashboard({ onNavigate }: { onNavigate: (p: string) => void }) {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-foreground">Good morning, Sarah 👋</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Here's what's happening with your contacts today.</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onNavigate("contacts")}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-muted transition-colors"
            >
              <UserPlus size={15} />
              Add Contact
            </button>
            <button
              onClick={() => onNavigate("email")}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
            >
              <Send size={15} />
              New Campaign
            </button>
          </div>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Total Contacts" value="4,128" change="+12.4%" positive icon={Users} color="#09825d" />
          <StatCard label="New This Month" value="341" change="+8.2%" positive icon={UserPlus} color="#3b82f6" />
          <StatCard label="Emails Sent" value="18.2K" change="+23.1%" positive icon={Mail} color="#f59e0b" />
          <StatCard label="SMS Delivered" value="2,841" change="-3.4%" positive={false} icon={MessageSquare} color="#8b5cf6" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Contact Growth */}
          <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-foreground">Contact Growth</h3>
                <p className="text-sm text-muted-foreground">New contacts over time</p>
              </div>
              <span className="flex items-center gap-1 text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-full">
                <TrendingUp size={12} /> +241% YoY
              </span>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={contactGrowth}>
                <defs>
                  <linearGradient id="colorContacts" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#09825d" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#09825d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Area type="monotone" dataKey="contacts" stroke="#09825d" strokeWidth={2} fill="url(#colorContacts)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Segments Pie */}
          <div className="bg-card rounded-xl border border-border p-5">
            <h3 className="text-foreground mb-1">Contacts by Segment</h3>
            <p className="text-sm text-muted-foreground mb-4">Distribution overview</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={segmentData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {segmentData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {segmentData.map((seg) => (
                <div key={seg.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
                    <span className="text-xs text-muted-foreground">{seg.name}</span>
                  </div>
                  <span className="text-xs font-medium text-foreground">{seg.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Email Performance */}
        <div className="bg-card rounded-xl border border-border p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-foreground">Email Performance</h3>
              <p className="text-sm text-muted-foreground">Sent vs opened this year</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={emailMetrics}>
              <defs>
                <linearGradient id="colorSent" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#09825d" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#09825d" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
              <Area type="monotone" dataKey="sent" name="Sent" stroke="#3b82f6" strokeWidth={2} fill="url(#colorSent)" />
              <Area type="monotone" dataKey="opened" name="Opened" stroke="#09825d" strokeWidth={2} fill="url(#colorOpened)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Recent Contacts */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-foreground">Recent Contacts</h3>
              <button onClick={() => onNavigate("contacts")} className="text-xs text-primary hover:underline font-medium">View all</button>
            </div>
            <div className="divide-y divide-border">
              {recentContacts.map((c) => (
                <div key={c.email} className="flex items-center gap-3 px-5 py-3">
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0">
                    {c.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{c.email}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-muted-foreground">{c.institution}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.status === "active" ? "bg-secondary text-primary" : "bg-muted text-muted-foreground"}`}>
                      {c.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Campaigns */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <h3 className="text-foreground">Recent Campaigns</h3>
              <button onClick={() => onNavigate("email")} className="text-xs text-primary hover:underline font-medium">View all</button>
            </div>
            <div className="divide-y divide-border">
              {recentCampaigns.map((c) => (
                <div key={c.name} className="px-5 py-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${c.type === "Email" ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"}`}>
                        {c.type}
                      </span>
                      <p className="text-sm font-medium text-foreground">{c.name}</p>
                    </div>
                    <span className="text-xs text-muted-foreground">{c.date}</span>
                  </div>
                  <div className="mt-1.5 flex gap-4">
                    <span className="text-xs text-muted-foreground">Sent: <strong className="text-foreground">{c.sent.toLocaleString()}</strong></span>
                    {c.opened && <span className="text-xs text-muted-foreground">Open rate: <strong className="text-primary">{c.opened}</strong></span>}
                    {c.delivered && <span className="text-xs text-muted-foreground">Delivered: <strong className="text-primary">{c.delivered}</strong></span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
