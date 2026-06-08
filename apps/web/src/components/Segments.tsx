import { useState } from "react";
import { Plus, Users, Zap, MoreHorizontal, Mail, X } from "lucide-react";

const SEGMENTS = [
  { id: 1, name: "UWI Students", type: "dynamic", contacts: 1840, description: "All contacts from University of the West Indies", filters: [{ field: "Institution", op: "is", value: "UWI" }], lastUpdated: "Jun 7, 2026" },
  { id: 2, name: "Hackathon 2026", type: "manual", contacts: 312, description: "March 2026 hackathon participants", filters: [{ field: "Tags", op: "contains", value: "Hackathon" }], lastUpdated: "Jun 3, 2026" },
  { id: 3, name: "Kingston Contacts", type: "dynamic", contacts: 680, description: "Contacts based in Kingston, Jamaica", filters: [{ field: "Location", op: "is", value: "Kingston" }], lastUpdated: "Jun 7, 2026" },
  { id: 4, name: "Active Partners", type: "dynamic", contacts: 420, description: "Partners with active status", filters: [{ field: "Tags", op: "contains", value: "Partner" }, { field: "Status", op: "is", value: "active" }], lastUpdated: "Jun 6, 2026" },
  { id: 5, name: "Alumni Network", type: "manual", contacts: 560, description: "University alumni", filters: [{ field: "Tags", op: "contains", value: "Alumni" }], lastUpdated: "May 28, 2026" },
  { id: 6, name: "Mentors", type: "dynamic", contacts: 88, description: "Identified mentors and coaches", filters: [{ field: "Tags", op: "contains", value: "Mentor" }], lastUpdated: "Jun 1, 2026" },
];

const FIELDS = ["Name", "Email", "Institution", "Location", "Program", "Tags", "Status"];
const OPS = ["is", "is not", "contains", "starts with"];

interface SegmentFilter {
  field: string;
  op: string;
  value: string;
}

interface NewSegment {
  name: string;
  desc: string;
  segType: string;
  filters: SegmentFilter[];
}

function CreateSegmentModal({ onClose, onSave }: { onClose: () => void; onSave: (s: NewSegment) => void }) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [segType, setSegType] = useState("dynamic");
  const [filters, setFilters] = useState<SegmentFilter[]>([{ field: "Institution", op: "is", value: "" }]);

  const addFilter = () => setFilters((f) => [...f, { field: "Institution", op: "is", value: "" }]);
  const removeFilter = (i: number) => setFilters((f) => f.filter((_, idx) => idx !== i));
  const updateFilter = (i: number, k: keyof SegmentFilter, v: string) =>
    setFilters((f) => f.map((filter, idx) => idx === i ? { ...filter, [k]: v } : filter));

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
      <div className="bg-card w-full max-w-lg rounded-xl border border-border shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-foreground">Create Segment</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground"><X size={18} /></button>
        </div>
        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Segment Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. UTT Engineering Students" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">Description</label>
            <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Brief description" className="w-full px-3 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/30 focus:border-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Type</label>
            <div className="flex gap-3">
              {["dynamic", "manual"].map((t) => (
                <button key={t} onClick={() => setSegType(t)} className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors capitalize ${segType === t ? "bg-secondary border-primary text-primary" : "border-border text-muted-foreground hover:bg-muted"}`}>
                  {t === "dynamic" ? <Zap size={14} /> : <Users size={14} />}
                  {t}
                </button>
              ))}
            </div>
          </div>
          {segType === "dynamic" && (
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Filter Rules</label>
              <div className="space-y-2">
                {filters.map((f, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <select value={f.field} onChange={(e) => updateFilter(i, "field", e.target.value)} className="flex-1 px-2 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:border-primary">
                      {FIELDS.map((fld) => <option key={fld}>{fld}</option>)}
                    </select>
                    <select value={f.op} onChange={(e) => updateFilter(i, "op", e.target.value)} className="w-28 px-2 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:border-primary">
                      {OPS.map((op) => <option key={op}>{op}</option>)}
                    </select>
                    <input value={f.value} onChange={(e) => updateFilter(i, "value", e.target.value)} placeholder="Value" className="flex-1 px-2 py-2 text-sm rounded-lg border border-border bg-input-background text-foreground focus:outline-none focus:border-primary" />
                    {filters.length > 1 && (
                      <button onClick={() => removeFilter(i)} className="text-muted-foreground hover:text-destructive"><X size={14} /></button>
                    )}
                  </div>
                ))}
                <button onClick={addFilter} className="text-sm text-primary hover:underline font-medium">+ Add filter</button>
              </div>
            </div>
          )}
        </div>
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-foreground rounded-lg border border-border hover:bg-muted transition-colors">Cancel</button>
          <button onClick={() => { onSave({ name, desc, segType, filters }); onClose(); }} className="px-4 py-2 text-sm font-medium bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            Create Segment
          </button>
        </div>
      </div>
    </div>
  );
}

export function Segments() {
  const [segments, setSegments] = useState(SEGMENTS);
  const [showCreate, setShowCreate] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-foreground">Segments</h1>
            <p className="text-sm text-muted-foreground mt-0.5">Group your contacts into targeted audiences</p>
          </div>
          <button onClick={() => setShowCreate(true)} className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary text-white hover:bg-primary/90 transition-colors">
            <Plus size={14} /> Create Segment
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total Segments", value: segments.length },
            { label: "Dynamic Segments", value: segments.filter((s) => s.type === "dynamic").length },
            { label: "Total Contacts Segmented", value: segments.reduce((a, s) => a + s.contacts, 0).toLocaleString() },
          ].map(({ label, value }) => (
            <div key={label} className="bg-card rounded-xl border border-border px-5 py-4">
              <p className="text-sm text-muted-foreground">{label}</p>
              <p className="text-2xl font-semibold text-foreground mt-1">{value}</p>
            </div>
          ))}
        </div>

        {/* Segment Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {segments.map((seg) => (
            <div key={seg.id} className="bg-card rounded-xl border border-border p-5 hover:border-primary/30 transition-colors group">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${seg.type === "dynamic" ? "bg-secondary text-primary" : "bg-blue-50 text-blue-600"}`}>
                    {seg.type === "dynamic" ? <Zap size={16} /> : <Users size={16} />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{seg.name}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${seg.type === "dynamic" ? "bg-secondary text-primary" : "bg-blue-50 text-blue-600"}`}>
                      {seg.type}
                    </span>
                  </div>
                </div>
                <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-muted text-muted-foreground transition-all">
                  <MoreHorizontal size={15} />
                </button>
              </div>
              <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{seg.description}</p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {seg.filters.map((f, i) => (
                  <span key={i} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
                    {f.field} {f.op} "{f.value}"
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-border">
                <div className="flex items-center gap-1.5 text-sm text-foreground">
                  <Users size={14} className="text-muted-foreground" />
                  <strong>{seg.contacts.toLocaleString()}</strong>
                  <span className="text-muted-foreground">contacts</span>
                </div>
                <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary bg-secondary rounded-lg hover:bg-accent transition-colors">
                  <Mail size={12} /> Send Campaign
                </button>
              </div>
            </div>
          ))}

          {/* Create new card */}
          <button
            onClick={() => setShowCreate(true)}
            className="border-2 border-dashed border-border rounded-xl p-5 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-colors min-h-[180px]"
          >
            <Plus size={24} />
            <span className="text-sm font-medium">Create New Segment</span>
          </button>
        </div>
      </div>

      {showCreate && <CreateSegmentModal onClose={() => setShowCreate(false)} onSave={(s) => setSegments((prev) => [...prev, { id: Date.now(), name: s.name, type: s.segType, contacts: 0, description: s.desc, filters: s.filters, lastUpdated: "Today" }])} />}
    </div>
  );
}
