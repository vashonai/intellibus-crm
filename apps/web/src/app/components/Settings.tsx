import { useState } from "react";
import { User, Bell, Lock, Plug, Palette, ChevronRight } from "lucide-react";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "integrations", label: "Integrations", icon: Plug },
  { id: "appearance", label: "Appearance", icon: Palette },
];

const INTEGRATIONS = [
  { name: "Twilio", desc: "SMS messaging provider", status: "connected", color: "#F22F46" },
  { name: "SendGrid", desc: "Email delivery service", status: "connected", color: "#1A82E2" },
  { name: "OpenRouter", desc: "AI / NLP query layer", status: "connected", color: "#09825d" },
  { name: "Google Workspace", desc: "Google login & calendar sync", status: "not_connected", color: "#4285F4" },
  { name: "Slack", desc: "Team notifications", status: "not_connected", color: "#4A154B" },
  { name: "Zapier", desc: "Workflow automation", status: "not_connected", color: "#FF4A00" },
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-10 h-5.5 rounded-full transition-colors ${checked ? "bg-primary" : "bg-switch-background"}`}
      style={{ height: 22 }}
    >
      <span className={`absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-4.5" : "translate-x-0"}`} style={{ width: 18, height: 18, transform: checked ? "translateX(18px)" : "translateX(0)" }} />
    </button>
  );
}

export function Settings() {
  const [section, setSection] = useState("profile");
  const [notifs, setNotifs] = useState({ newContact: true, campaignSent: true, campaignReport: false, smsReply: true, duplicateDetected: true, weeklyReport: false });
  const [dark, setDark] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-5xl mx-auto px-6 py-6">
        <h1 className="text-foreground mb-6">Settings</h1>

        <div className="flex gap-5">
          {/* Sidebar */}
          <div className="w-44 flex-shrink-0">
            <nav className="space-y-1">
              {SECTIONS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setSection(id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${section === id ? "bg-secondary text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                >
                  <Icon size={16} />
                  {label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 space-y-5">
            {section === "profile" && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-5">
                <h2 className="text-foreground">Profile Information</h2>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-primary text-xl font-semibold">SA</div>
                  <div>
                    <button className="px-3 py-1.5 text-sm font-medium rounded-lg border border-border hover:bg-muted transition-colors">Change Photo</button>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG up to 2MB</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "First Name", value: "Sarah" },
                    { label: "Last Name", value: "Anderson" },
                    { label: "Email", value: "s.anderson@nexus.tt" },
                    { label: "Phone", value: "+1 868-555-0100" },
                    { label: "Organization", value: "NexusCRM" },
                    { label: "Role", value: "CRM Administrator" },
                  ].map(({ label, value }) => (
                    <div key={label} className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
                      <input defaultValue={value} className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">Save Changes</button>
                </div>
              </div>
            )}

            {section === "notifications" && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-5">
                <h2 className="text-foreground">Notification Preferences</h2>
                <div className="space-y-4">
                  {([
                    { key: "newContact", label: "New contact added", desc: "When a contact is created or imported" },
                    { key: "campaignSent", label: "Campaign sent", desc: "When an email or SMS campaign is dispatched" },
                    { key: "campaignReport", label: "Campaign report ready", desc: "24h performance summary after campaign" },
                    { key: "smsReply", label: "SMS reply received", desc: "When a contact replies to an SMS" },
                    { key: "duplicateDetected", label: "Duplicate contact detected", desc: "When the system finds a potential duplicate" },
                    { key: "weeklyReport", label: "Weekly CRM digest", desc: "Summary of activity every Monday" },
                  ] as { key: keyof typeof notifs; label: string; desc: string }[]).map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                      </div>
                      <Toggle checked={notifs[key]} onChange={() => setNotifs((n) => ({ ...n, [key]: !n[key] }))} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {section === "security" && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-6">
                <h2 className="text-foreground">Security</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Current Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">Confirm New Password</label>
                    <input type="password" placeholder="••••••••" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
                  </div>
                  <button className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">Update Password</button>
                </div>
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-xs text-muted-foreground mt-0.5">Add an extra layer of security to your account</p>
                    </div>
                    <button className="px-3 py-1.5 text-sm font-medium text-primary border border-primary/30 rounded-lg bg-secondary hover:bg-accent transition-colors">Enable 2FA</button>
                  </div>
                </div>
              </div>
            )}

            {section === "integrations" && (
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="px-6 py-4 border-b border-border">
                  <h2 className="text-foreground">Integrations</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">Connect third-party services to extend your CRM</p>
                </div>
                <div className="divide-y divide-border">
                  {INTEGRATIONS.map((intg) => (
                    <div key={intg.name} className="flex items-center justify-between px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white text-sm" style={{ backgroundColor: intg.color }}>
                          {intg.name[0]}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">{intg.name}</p>
                          <p className="text-xs text-muted-foreground">{intg.desc}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {intg.status === "connected" ? (
                          <>
                            <span className="text-xs font-medium text-primary bg-secondary px-2 py-1 rounded-full">Connected</span>
                            <button className="text-xs text-muted-foreground hover:text-destructive transition-colors">Disconnect</button>
                          </>
                        ) : (
                          <button className="flex items-center gap-1 text-sm font-medium text-primary hover:underline">Connect <ChevronRight size={13} /></button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {section === "appearance" && (
              <div className="bg-card rounded-xl border border-border p-6 space-y-5">
                <h2 className="text-foreground">Appearance</h2>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">Dark Mode</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Switch to dark theme (coming soon)</p>
                  </div>
                  <Toggle checked={dark} onChange={() => setDark((d) => !d)} />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-3">Sidebar Position</p>
                  <div className="flex gap-3">
                    {["Left (default)", "Compact"].map((opt) => (
                      <button key={opt} className={`px-4 py-2 text-sm font-medium rounded-lg border-2 transition-colors ${opt.includes("default") ? "border-primary bg-secondary text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
