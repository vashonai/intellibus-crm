import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

const contactGrowth = [
  { month: "Jan", total: 1200, new: 180 },
  { month: "Feb", total: 1850, new: 650 },
  { month: "Mar", total: 2300, new: 450 },
  { month: "Apr", total: 2900, new: 600 },
  { month: "May", total: 3400, new: 500 },
  { month: "Jun", total: 4128, new: 728 },
];

const emailPerformance = [
  { campaign: "June NL", openRate: 47.2, clickRate: 10.0, bounceRate: 0.9 },
  { campaign: "Hackathon", openRate: 61.8, clickRate: 26.5, bounceRate: 1.0 },
  { campaign: "Welcome", openRate: 66.9, clickRate: 26.1, bounceRate: 1.5 },
  { campaign: "Partner", openRate: 47.1, clickRate: 15.9, bounceRate: 1.9 },
];

const segmentPie = [
  { name: "UWI Students", value: 1840, color: "#09825d" },
  { name: "Active Partners", value: 420, color: "#34d399" },
  { name: "Hackathon", value: 312, color: "#3b82f6" },
  { name: "Alumni", value: 560, color: "#f59e0b" },
  { name: "Mentors", value: 88, color: "#8b5cf6" },
];

const smsWeekly = [
  { day: "Mon", sent: 120 },
  { day: "Tue", sent: 340 },
  { day: "Wed", sent: 180 },
  { day: "Thu", sent: 560 },
  { day: "Fri", sent: 420 },
  { day: "Sat", sent: 90 },
  { day: "Sun", sent: 40 },
];

const topContacts = [
  { name: "Jordan Williams", opens: 24, clicks: 12, institution: "UWI" },
  { name: "Devon Clarke", opens: 21, clicks: 10, institution: "Tech Hub" },
  { name: "Priya Rampersad", opens: 19, clicks: 8, institution: "UTT" },
  { name: "Andre Joseph", opens: 17, clicks: 7, institution: "GORTT" },
  { name: "Marcus Reid", opens: 15, clicks: 6, institution: "NCB" },
];

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-4">
      <h3 className="text-foreground">{title}</h3>
      {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
    </div>
  );
}

export function Analytics() {
  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-6 space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-0.5">Insights into your CRM activity and engagement</p>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Contacts", value: "4,128", sub: "+728 this month" },
            { label: "Email Open Rate", value: "55.8%", sub: "Across all campaigns" },
            { label: "SMS Delivery Rate", value: "98.4%", sub: "Industry avg: 95%" },
            { label: "Active Segments", value: "6", sub: "3 dynamic, 3 manual" },
          ].map(({ label, value, sub }) => (
            <div key={label} className="bg-card rounded-xl border border-border px-5 py-4">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-semibold text-foreground mt-1">{value}</p>
              <p className="text-xs text-primary mt-1">{sub}</p>
            </div>
          ))}
        </div>

        {/* Contact Growth & Segment Dist */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 bg-card rounded-xl border border-border p-5">
            <SectionTitle title="Contact Growth" subtitle="Total and new contacts by month" />
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={contactGrowth}>
                <defs>
                  <linearGradient id="gTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#09825d" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#09825d" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gNew" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Area type="monotone" dataKey="total" name="Total" stroke="#09825d" strokeWidth={2} fill="url(#gTotal)" />
                <Area type="monotone" dataKey="new" name="New" stroke="#3b82f6" strokeWidth={2} fill="url(#gNew)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <SectionTitle title="Segment Distribution" />
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={segmentPie} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                  {segmentPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {segmentPie.map((s) => (
                <div key={s.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                    <span className="text-xs text-muted-foreground">{s.name}</span>
                  </div>
                  <span className="text-xs font-medium text-foreground">{s.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Email Performance & SMS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="bg-card rounded-xl border border-border p-5">
            <SectionTitle title="Email Campaign Performance" subtitle="Open, click, and bounce rates by campaign" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={emailPerformance} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="campaign" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} unit="%" />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} formatter={(v: any) => `${v}%`} />
                <Bar dataKey="openRate" name="Open Rate" fill="#09825d" radius={[4, 4, 0, 0]} />
                <Bar dataKey="clickRate" name="Click Rate" fill="#34d399" radius={[4, 4, 0, 0]} />
                <Bar dataKey="bounceRate" name="Bounce Rate" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-card rounded-xl border border-border p-5">
            <SectionTitle title="SMS Activity (This Week)" subtitle="Messages sent per day" />
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={smsWeekly}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e5e7eb", fontSize: 13 }} />
                <Bar dataKey="sent" name="SMS Sent" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Most Engaged Contacts */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="px-5 py-4 border-b border-border">
            <h3 className="text-foreground">Most Engaged Contacts</h3>
            <p className="text-sm text-muted-foreground mt-0.5">Contacts with highest email opens and clicks</p>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-5 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Contact</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Opens</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Clicks</th>
                <th className="px-5 py-3 text-right text-xs font-medium text-muted-foreground uppercase tracking-wide">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {topContacts.map((c, i) => {
                const engagementPct = Math.round((c.clicks / c.opens) * 100);
                return (
                  <tr key={c.name} className="hover:bg-muted/30 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <span className="w-5 text-xs text-muted-foreground">{i + 1}</span>
                        <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-xs font-semibold">
                          {c.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{c.name}</p>
                          <p className="text-xs text-muted-foreground">{c.institution}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-right text-sm font-medium text-foreground">{c.opens}</td>
                    <td className="px-5 py-3 text-right text-sm font-medium text-foreground">{c.clicks}</td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${engagementPct}%` }} />
                        </div>
                        <span className="text-xs font-medium text-primary">{engagementPct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
