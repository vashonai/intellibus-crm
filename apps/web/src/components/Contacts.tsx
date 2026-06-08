import { useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Upload,
  Download,
  MoreHorizontal,
  Mail,
  MessageSquare,
  Trash2,
  X,
  Check,
} from "lucide-react";

const CONTACTS = [
  { id: 1, name: "Jordan Williams", email: "j.williams@uwi.edu", phone: "+1 868-555-0101", institution: "UWI", program: "Computer Science", location: "Port of Spain", status: "active", tags: ["Student", "Hackathon"], lastContacted: "Jun 7, 2026" },
  { id: 2, name: "Kezia Thompson", email: "kezia.t@gmail.com", phone: "+1 868-555-0102", institution: "UTT", program: "Engineering", location: "San Fernando", status: "active", tags: ["Student"], lastContacted: "Jun 7, 2026" },
  { id: 3, name: "Marcus Reid", email: "mreid@company.com", phone: "+1 876-555-0103", institution: "NCB", program: "Finance", location: "Kingston", status: "active", tags: ["Partner"], lastContacted: "Jun 6, 2026" },
  { id: 4, name: "Alana Brown", email: "alana.b@uwi.edu", phone: "+1 868-555-0104", institution: "UWI", program: "Medicine", location: "Port of Spain", status: "inactive", tags: ["Alumni"], lastContacted: "Jun 6, 2026" },
  { id: 5, name: "Devon Clarke", email: "dclarke@tech.tt", phone: "+1 868-555-0105", institution: "Tech Hub", program: "Software Dev", location: "Chaguanas", status: "active", tags: ["Partner", "Mentor"], lastContacted: "Jun 5, 2026" },
  { id: 6, name: "Priya Rampersad", email: "p.rampersad@utt.edu", phone: "+1 868-555-0106", institution: "UTT", program: "Data Science", location: "Couva", status: "active", tags: ["Student", "Hackathon"], lastContacted: "Jun 4, 2026" },
  { id: 7, name: "Andre Joseph", email: "a.joseph@gov.tt", phone: "+1 868-555-0107", institution: "GORTT", program: "Public Sector", location: "Port of Spain", status: "active", tags: ["Government"], lastContacted: "Jun 3, 2026" },
  { id: 8, name: "Simone Chang", email: "s.chang@bank.com", phone: "+1 868-555-0108", institution: "First Citizens", program: "Banking", location: "Port of Spain", status: "inactive", tags: ["Partner"], lastContacted: "May 30, 2026" },
  { id: 9, name: "Rahul Maharaj", email: "r.maharaj@uwi.edu", phone: "+1 868-555-0109", institution: "UWI", program: "Law", location: "St. Augustine", status: "active", tags: ["Student", "Alumni"], lastContacted: "May 28, 2026" },
  { id: 10, name: "Tanya Phillip", email: "tanya.p@ngo.org", phone: "+1 868-555-0110", institution: "CUSO", program: "NGO", location: "Tobago", status: "active", tags: ["Partner"], lastContacted: "May 25, 2026" },
];

const TAG_COLORS: Record<string, string> = {
  Student: "bg-blue-50 text-blue-600",
  Hackathon: "bg-purple-50 text-purple-600",
  Partner: "bg-amber-50 text-amber-600",
  Alumni: "bg-teal-50 text-teal-600",
  Mentor: "bg-green-50 text-green-600",
  Government: "bg-red-50 text-red-600",
};

interface ContactForm {
  name: string;
  email: string;
  phone: string;
  institution: string;
  program: string;
  location: string;
}

interface AddContactModalProps {
  onClose: () => void;
  onSave: (c: ContactForm) => void;
}

function AddContactModal({ onClose, onSave }: AddContactModalProps) {
  const [form, setForm] = useState<ContactForm>({ name: "", email: "", phone: "", institution: "", program: "", location: "" });
  const set = (k: keyof ContactForm) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-card w-full max-w-lg rounded-xl border border-border shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-foreground">Add New Contact</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-2 gap-4">
          {[
            { label: "Full Name", key: "name" as keyof ContactForm, placeholder: "e.g. Jordan Williams" },
            { label: "Email Address", key: "email" as keyof ContactForm, placeholder: "e.g. j.williams@uwi.edu" },
            { label: "Phone Number", key: "phone" as keyof ContactForm, placeholder: "+1 868-555-0000" },
            { label: "Institution", key: "institution" as keyof ContactForm, placeholder: "e.g. UWI, UTT" },
            { label: "Program / Department", key: "program" as keyof ContactForm, placeholder: "e.g. Computer Science" },
            { label: "Location", key: "location" as keyof ContactForm, placeholder: "e.g. Port of Spain" },
          ].map(({ label, key, placeholder }) => (
            <div key={key} className="col-span-2 sm:col-span-1">
              <label className="block text-sm font-medium text-foreground mb-1">{label}</label>
              <input
                value={form[key]}
                onChange={set(key)}
                placeholder={placeholder}
                className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-colors"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground rounded-lg border border-border hover:bg-muted transition-colors">Cancel</button>
          <button onClick={() => { onSave(form); onClose(); }} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            Save Contact
          </button>
        </div>
      </div>
    </div>
  );
}

export function Contacts() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [contacts, setContacts] = useState(CONTACTS);

  const filtered = contacts.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch = !q || c.name.toLowerCase().includes(q) || c.email.includes(q) || c.institution.toLowerCase().includes(q);
    const matchStatus = statusFilter === "all" || c.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const toggleSelect = (id: number) =>
    setSelected((s) => s.includes(id) ? s.filter((x) => x !== id) : [...s, id]);

  const toggleAll = () =>
    setSelected(selected.length === filtered.length ? [] : filtered.map((c) => c.id));

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-foreground">Contacts</h1>
            <p className="text-sm text-muted-foreground mt-0.5">{contacts.length.toLocaleString()} total contacts</p>
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-muted transition-colors">
              <Upload size={14} /> Import
            </button>
            <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-muted transition-colors">
              <Download size={14} /> Export
            </button>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors"
            >
              <Plus size={14} /> Add Contact
            </button>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-3 mb-4">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search contacts..."
              className="w-full pl-9 pr-4 py-2 text-sm rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary transition-colors"
            />
          </div>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {["all", "active", "inactive"].map((s) => (
              <button
                key={s}
                onClick={() => setStatusFilter(s)}
                className={`px-3 py-2 text-sm font-medium capitalize transition-colors ${statusFilter === s ? "bg-primary text-white" : "bg-card text-muted-foreground hover:bg-muted"}`}
              >
                {s}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg border border-border text-foreground hover:bg-muted transition-colors">
            <Filter size={14} /> Filters
          </button>
        </div>

        {/* Bulk Actions */}
        {selected.length > 0 && (
          <div className="flex items-center gap-3 mb-4 px-4 py-2.5 bg-secondary rounded-lg border border-accent">
            <span className="text-sm font-medium text-primary">{selected.length} selected</span>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-primary/30 text-primary hover:bg-accent transition-colors">
              <Mail size={12} /> Email
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-primary/30 text-primary hover:bg-accent transition-colors">
              <MessageSquare size={12} /> SMS
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-red-200 text-destructive hover:bg-red-50 transition-colors">
              <Trash2 size={12} /> Delete
            </button>
            <button onClick={() => setSelected([])} className="ml-auto text-muted-foreground hover:text-foreground">
              <X size={14} />
            </button>
          </div>
        )}

        {/* Table */}
        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="w-10 px-4 py-3 text-left">
                  <button onClick={toggleAll} className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.length === filtered.length && filtered.length > 0 ? "bg-primary border-primary" : "border-border bg-card hover:border-primary"}`}>
                    {selected.length === filtered.length && filtered.length > 0 && <Check size={10} className="text-white" />}
                  </button>
                </th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Institution</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Location</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide hidden lg:table-cell">Tags</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wide hidden md:table-cell">Last Contacted</th>
                <th className="px-4 py-3 w-10" />
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((c) => (
                <tr key={c.id} className={`group hover:bg-muted/30 transition-colors ${selected.includes(c.id) ? "bg-secondary/40" : ""}`}>
                  <td className="px-4 py-3">
                    <button onClick={() => toggleSelect(c.id)} className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selected.includes(c.id) ? "bg-primary border-primary" : "border-border bg-card hover:border-primary"}`}>
                      {selected.includes(c.id) && <Check size={10} className="text-white" />}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-primary text-xs font-semibold flex-shrink-0">
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{c.name}</p>
                        <p className="text-xs text-muted-foreground">{c.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <p className="text-sm text-foreground">{c.institution}</p>
                    <p className="text-xs text-muted-foreground">{c.program}</p>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">{c.location}</td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <div className="flex flex-wrap gap-1">
                      {c.tags.map((t) => (
                        <span key={t} className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[t] || "bg-muted text-muted-foreground"}`}>{t}</span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${c.status === "active" ? "bg-secondary text-primary" : "bg-muted text-muted-foreground"}`}>
                      {c.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{c.lastContacted}</td>
                  <td className="px-4 py-3">
                    <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-all">
                      <MoreHorizontal size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-muted-foreground text-sm">No contacts found</p>
            </div>
          )}
        </div>

        {/* Pagination hint */}
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-muted-foreground">Showing {filtered.length} of {contacts.length} contacts</p>
          <div className="flex gap-1">
            {[1, 2, 3].map((p) => (
              <button key={p} className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${p === 1 ? "bg-primary text-white" : "text-muted-foreground hover:bg-muted"}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      {showAdd && <AddContactModal onClose={() => setShowAdd(false)} onSave={(c) => setContacts((prev) => [...prev, { ...c, id: Date.now(), status: "active", tags: [], lastContacted: "Today" }])} />}
    </div>
  );
}
