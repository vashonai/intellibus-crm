import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Contacts } from "./components/Contacts";
import { Segments } from "./components/Segments";
import { EmailCampaigns } from "./components/EmailCampaigns";
import { SMS } from "./components/SMS";
import { Analytics } from "./components/Analytics";
import { Chatbot } from "./components/Chatbot";
import { Settings } from "./components/Settings";

{/* MARKER-MAKE-KIT-INVOKED */}

const PAGE_TITLES: Record<string, string> = {
  dashboard: "Dashboard",
  contacts: "Contacts",
  segments: "Segments",
  email: "Email",
  sms: "SMS",
  analytics: "Analytics",
  chatbot: "AI Assistant",
  settings: "Settings",
};

export default function App() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-full bg-background" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed((c) => !c)}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="flex-shrink-0 h-16 bg-card border-b border-border flex items-center justify-between px-6">
          <h2 className="text-foreground">{PAGE_TITLES[activePage]}</h2>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:inline">Community Department</span>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-sm font-semibold cursor-pointer hover:ring-2 hover:ring-primary/30 transition-all">
              SA
            </div>
          </div>
        </header>

        {/* Page content */}
        <div className="flex-1 overflow-hidden flex flex-col">
          {activePage === "dashboard" && <Dashboard onNavigate={setActivePage} />}
          {activePage === "contacts" && <Contacts />}
          {activePage === "segments" && <Segments />}
          {activePage === "email" && <EmailCampaigns />}
          {activePage === "sms" && <SMS />}
          {activePage === "analytics" && <Analytics />}
          {activePage === "chatbot" && <Chatbot />}
          {activePage === "settings" && <Settings />}
        </div>
      </div>
    </div>
  );
}
