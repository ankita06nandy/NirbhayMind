import { useMemo, useState } from "react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, Bell, Building2,
  CalendarDays, CheckCircle2, ChevronDown, ClipboardList, Download, FileBarChart,
  FileCheck2, HandHeart, Landmark, LayoutDashboard, LogOut, Map, Menu,
  Megaphone, Moon, Search, Settings, ShieldCheck, Siren, Sun, Users, UserCog,
  X, BriefcaseMedical, Scale, HeartPulse, MapPin, Clock3, Plus, Pencil,
  UserX, Filter, Eye, CircleAlert, TrendingUp, Stethoscope
} from "lucide-react";
import "./StateAdministratorDashboard.css";

const districts = [
  { name: "Alipurduar", victims: 86, active: 54, pending: 17, high: 9, critical: 2, counsellors: 5, admins: 1, support: 62, delay: 8, trend: "up" },
  { name: "Bankura", victims: 112, active: 73, pending: 21, high: 12, critical: 3, counsellors: 6, admins: 1, support: 71, delay: 6, trend: "down" },
  { name: "Birbhum", victims: 98, active: 61, pending: 19, high: 11, critical: 2, counsellors: 5, admins: 1, support: 68, delay: 7, trend: "up" },
  { name: "Cooch Behar", victims: 105, active: 68, pending: 16, high: 10, critical: 1, counsellors: 6, admins: 1, support: 76, delay: 4, trend: "down" },
  { name: "Dakshin Dinajpur", victims: 74, active: 48, pending: 14, high: 8, critical: 1, counsellors: 4, admins: 1, support: 59, delay: 9, trend: "up" },
  { name: "Darjeeling", victims: 91, active: 58, pending: 13, high: 7, critical: 1, counsellors: 6, admins: 1, support: 81, delay: 3, trend: "down" },
  { name: "Hooghly", victims: 143, active: 91, pending: 24, high: 14, critical: 3, counsellors: 8, admins: 1, support: 78, delay: 5, trend: "stable" },
  { name: "Howrah", victims: 158, active: 103, pending: 28, high: 18, critical: 4, counsellors: 8, admins: 1, support: 73, delay: 8, trend: "up" },
  { name: "Jalpaiguri", victims: 102, active: 67, pending: 17, high: 9, critical: 2, counsellors: 6, admins: 1, support: 74, delay: 4, trend: "stable" },
  { name: "Jhargram", victims: 63, active: 41, pending: 11, high: 6, critical: 1, counsellors: 4, admins: 1, support: 57, delay: 8, trend: "up" },
  { name: "Kalimpong", victims: 42, active: 28, pending: 7, high: 3, critical: 0, counsellors: 3, admins: 1, support: 84, delay: 2, trend: "stable" },
  { name: "Kolkata", victims: 246, active: 158, pending: 32, high: 26, critical: 6, counsellors: 14, admins: 2, support: 92, delay: 3, trend: "down" },
  { name: "Malda", victims: 137, active: 88, pending: 26, high: 16, critical: 3, counsellors: 7, admins: 1, support: 66, delay: 9, trend: "up" },
  { name: "Murshidabad", victims: 174, active: 112, pending: 31, high: 21, critical: 5, counsellors: 8, admins: 1, support: 61, delay: 11, trend: "up" },
  { name: "Nadia", victims: 151, active: 97, pending: 25, high: 17, critical: 4, counsellors: 8, admins: 1, support: 75, delay: 5, trend: "stable" },
  { name: "North 24 Parganas", victims: 221, active: 143, pending: 37, high: 25, critical: 6, counsellors: 12, admins: 2, support: 79, delay: 6, trend: "up" },
  { name: "Paschim Bardhaman", victims: 128, active: 82, pending: 22, high: 13, critical: 3, counsellors: 7, admins: 1, support: 77, delay: 4, trend: "down" },
  { name: "Paschim Medinipur", victims: 146, active: 94, pending: 24, high: 15, critical: 3, counsellors: 8, admins: 1, support: 69, delay: 7, trend: "stable" },
  { name: "Purba Bardhaman", victims: 133, active: 86, pending: 20, high: 12, critical: 2, counsellors: 7, admins: 1, support: 82, delay: 3, trend: "down" },
  { name: "Purba Medinipur", victims: 121, active: 78, pending: 18, high: 11, critical: 2, counsellors: 7, admins: 1, support: 86, delay: 3, trend: "stable" },
  { name: "Purulia", victims: 88, active: 56, pending: 16, high: 10, critical: 2, counsellors: 5, admins: 1, support: 63, delay: 8, trend: "up" },
  { name: "South 24 Parganas", victims: 204, active: 132, pending: 35, high: 24, critical: 5, counsellors: 11, admins: 2, support: 65, delay: 10, trend: "up" },
  { name: "Uttar Dinajpur", victims: 95, active: 61, pending: 18, high: 10, critical: 2, counsellors: 5, admins: 1, support: 64, delay: 8, trend: "up" }
];

const initialStaff = [
  { id: "COU-1042", name: "Ananya Sen", district: "Kolkata", role: "Counsellor", caseload: 18, sessions: 42, followups: 4, status: "Active" },
  { id: "COU-1088", name: "Ritwik Das", district: "Howrah", role: "Counsellor", caseload: 21, sessions: 36, followups: 6, status: "Active" },
  { id: "COU-1120", name: "Sohini Roy", district: "North 24 Parganas", role: "Counsellor", caseload: 14, sessions: 39, followups: 2, status: "Active" },
  { id: "COU-1164", name: "Arjun Dey", district: "Murshidabad", role: "Counsellor", caseload: 23, sessions: 31, followups: 8, status: "Active" },
  { id: "ADM-2001", name: "District Admin — Kolkata", district: "Kolkata", role: "District Administrator", caseload: 0, sessions: 0, followups: 0, status: "Active" },
  { id: "COU-1205", name: "Moumita Paul", district: "Malda", role: "Counsellor", caseload: 19, sessions: 27, followups: 5, status: "Inactive" }
];

const initialCases = [
  { id: "WB-26081", district: "Kolkata", stage: "Protection planning", risk: "Critical", status: "Active", owner: "Ananya Sen", due: "2026-12-09" },
  { id: "WB-26074", district: "Murshidabad", stage: "Legal support", risk: "High", status: "Pending", owner: "Arjun Dey", due: "2026-12-07" },
  { id: "WB-26068", district: "Howrah", stage: "Counselling", risk: "Moderate", status: "Active", owner: "Ritwik Das", due: "2026-12-12" },
  { id: "WB-26052", district: "South 24 Parganas", stage: "Medical referral", risk: "High", status: "Pending", owner: "Unassigned", due: "2026-12-06" },
  { id: "WB-26031", district: "North 24 Parganas", stage: "Follow-up", risk: "Low", status: "Closed", owner: "Sohini Roy", due: "2026-12-03" },
  { id: "WB-26019", district: "Malda", stage: "Relocation support", risk: "Critical", status: "Active", owner: "Unassigned", due: "2026-12-08" }
];

const initialInterventions = [
  { id: "INT-301", district: "Kolkata", type: "Legal aid", status: "In progress", need: "High" },
  { id: "INT-302", district: "Howrah", type: "Medical support", status: "Pending", need: "Critical" },
  { id: "INT-303", district: "Murshidabad", type: "Safe relocation", status: "Pending", need: "High" },
  { id: "INT-304", district: "Darjeeling", type: "Protection planning", status: "Completed", need: "Moderate" },
  { id: "INT-305", district: "Malda", type: "Legal aid", status: "In progress", need: "High" }
];

const navItems = [
  ["overview", "State Overview", LayoutDashboard],
  ["districts", "District Management", Map],
  ["risk", "State Risk Map", Activity],
  ["staff", "Counsellors & Staff", Users],
  ["cases", "Case Oversight", ClipboardList],
  ["interventions", "Interventions & Support", HandHeart],
  ["reports", "Reports & Analytics", FileBarChart],
  ["resources", "Resource Allocation", BriefcaseMedical],
  ["notifications", "Notifications & Escalations", Bell],
  ["users", "User Management", UserCog],
  ["announcements", "Announcements", Megaphone],
  ["audit", "Audit & Security", ShieldCheck],
  ["settings", "Settings", Settings]
];

const total = (key) => districts.reduce((sum, district) => sum + district[key], 0);
const riskClass = (risk) => risk.toLowerCase();

function Metric({ label, value, note, icon: Icon, tone = "wine" }) {
  return <article className="sa-metric"><div className={`sa-metric-icon ${tone}`}><Icon size={19} /></div><div><span>{label}</span><strong>{value}</strong><small>{note}</small></div></article>;
}

function SectionTitle({ eyebrow, title, description, action }) {
  return <div className="sa-section-title"><div><span>{eyebrow}</span><h2>{title}</h2><p>{description}</p></div>{action}</div>;
}

function StateAdministratorDashboard({ onLogout, theme = "light", onToggleTheme }) {
  const [section, setSection] = useState("overview");
  const [selectedDistrict, setSelectedDistrict] = useState("Kolkata");
  const [districtSearch, setDistrictSearch] = useState("");
  const [caseDistrict, setCaseDistrict] = useState("All districts");
  const [caseRisk, setCaseRisk] = useState("All risks");
  const [caseStatus, setCaseStatus] = useState("All statuses");
  const [caseStage, setCaseStage] = useState("All stages");
  const [selectedCaseId, setSelectedCaseId] = useState("WB-26081");
  const [staff, setStaff] = useState(initialStaff);
  const [cases, setCases] = useState(initialCases);
  const [interventions, setInterventions] = useState(initialInterventions);
  const [staffForm, setStaffForm] = useState({ name: "", district: "Kolkata", role: "Counsellor" });
  const [showStaffForm, setShowStaffForm] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [announcementDistrict, setAnnouncementDistrict] = useState("All districts");
  const [announcements, setAnnouncements] = useState([]);
  const [alertRead, setAlertRead] = useState([]);
  const [resourceDistrict, setResourceDistrict] = useState("Murshidabad");
  const [resourceAmount, setResourceAmount] = useState("Additional counsellor");
  const [resourceRequests, setResourceRequests] = useState([]);
  const [auditLog, setAuditLog] = useState(["State dashboard demo opened", "Sample district metrics loaded"]);
  const [mobileNav, setMobileNav] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");

  const filteredDistricts = useMemo(() => districts.filter(d => d.name.toLowerCase().includes(districtSearch.toLowerCase())), [districtSearch]);
  const filteredCases = useMemo(() => cases.filter(c => (caseDistrict === "All districts" || c.district === caseDistrict) && (caseRisk === "All risks" || c.risk === caseRisk) && (caseStatus === "All statuses" || c.status === caseStatus) && (caseStage === "All stages" || c.stage === caseStage)), [cases, caseDistrict, caseRisk, caseStatus, caseStage]);
  const currentDistrict = districts.find(d => d.name === selectedDistrict) || districts[11];
  const activeStaff = staff.filter(s => s.status === "Active");
  const criticalCount = total("critical");
  const highCount = total("high");
  const pendingCount = total("pending");
  const districtNames = districts.map(d => d.name);

  const record = (message) => setAuditLog(previous => [`${new Date().toLocaleString()} — ${message}`, ...previous].slice(0, 30));
  const openSection = (next) => { setSection(next); setMobileNav(false); };
  const addStaff = (event) => {
    event.preventDefault();
    if (!staffForm.name.trim()) return;
    const id = `USR-${String(Date.now()).slice(-5)}`;
    setStaff(previous => [...previous, { id, name: staffForm.name.trim(), district: staffForm.district, role: staffForm.role, caseload: 0, sessions: 0, followups: 0, status: "Active" }]);
    record(`Added demo staff record ${id}`);
    setStaffForm({ name: "", district: "Kolkata", role: "Counsellor" });
    setShowStaffForm(false);
  };
  const exportCsv = () => {
    const rows = [["District", "Victims", "Active cases", "Pending cases", "High risk", "Critical risk", "Counsellors", "Support coverage"], ...districts.map(d => [d.name,d.victims,d.active,d.pending,d.high,d.critical,d.counsellors,d.support])];
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"','""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const link = document.createElement("a"); link.href = url; link.download = "nirbhaymind-state-report-demo.csv"; link.click(); URL.revokeObjectURL(url);
    record("Exported illustrative district report as CSV");
  };
  const printReport = () => { record("Opened print dialog for PDF report"); window.print(); };

  const renderOverview = () => <>
    <SectionTitle eyebrow="WEST BENGAL · STATE COMMAND CENTRE" title="State Overview" description="A consolidated view of district activity, case pressure and support coverage." action={<span className="sa-demo-tag"><Activity size={14}/> Demo data</span>} />
    <div className="sa-metric-grid">
      <Metric label="Registered victims" value={total("victims").toLocaleString("en-IN")} note="Across 23 districts" icon={Users}/>
      <Metric label="Active cases" value={total("active").toLocaleString("en-IN")} note={`${pendingCount} pending cases`} icon={ClipboardList} tone="blue"/>
      <Metric label="Closed cases" value="418" note="Illustrative reporting period" icon={CheckCircle2} tone="green"/>
      <Metric label="High + critical risk" value={(highCount+criticalCount).toLocaleString("en-IN")} note={`${criticalCount} critical · ${highCount} high`} icon={Siren} tone="red"/>
      <Metric label="Counsellors" value={total("counsellors")} note={`${activeStaff.length} active demo staff records`} icon={HeartPulse} tone="blue"/>
      <Metric label="District administrators" value={total("admins")} note="Across district offices" icon={Landmark}/>
      <Metric label="Interventions" value="286" note="Legal, medical, protection & more" icon={HandHeart} tone="green"/>
      <Metric label="Pending support requests" value="47" note="Require district follow-up" icon={AlertTriangle} tone="red"/>
    </div>
    <div className="sa-overview-grid">
      <article className="sa-panel"><div className="sa-panel-heading"><div><h3>Statewide wellbeing snapshot</h3><p>Illustrative aggregated check-in indicators</p></div><HeartPulse size={20}/></div><div className="sa-wellbeing-list">{[["Improving wellbeing",58,"green"],["Stable wellbeing",29,"blue"],["Declining wellbeing",13,"red"]].map(([label,value,tone])=><div className="sa-progress-row" key={label}><div><span>{label}</span><b>{value}%</b></div><div className="sa-progress"><i className={tone} style={{width:`${value}%`}}/></div></div>)}</div><div className="sa-distress-score"><span>Average distress indicator</span><strong>42<span>/100</span></strong><small>Illustrative score · lower is better</small></div></article>
      <article className="sa-panel"><div className="sa-panel-heading"><div><h3>Districts needing attention</h3><p>Based on demo risk and delay indicators</p></div><AlertTriangle size={20}/></div><div className="sa-compact-list">{[...districts].sort((a,b)=>(b.critical*3+b.delay)-(a.critical*3+a.delay)).slice(0,5).map(d=><button key={d.name} onClick={()=>{setSelectedDistrict(d.name);openSection("districts");}}><span><b>{d.name}</b><small>{d.critical} critical · {d.delay} delayed</small></span><ArrowUpRight size={17}/></button>)}</div></article>
    </div>
    <div className="sa-panel sa-table-panel"><div className="sa-panel-heading"><div><h3>District performance at a glance</h3><p>Support coverage and active caseload by district</p></div><button className="sa-text-button" onClick={()=>openSection("districts")}>View all districts <ArrowUpRight size={15}/></button></div><DistrictTable rows={[...districts].sort((a,b)=>a.support-b.support).slice(0,7)} onSelect={d=>{setSelectedDistrict(d);openSection("districts");}}/></div>
  </>;

  const renderDistricts = () => <>
    <SectionTitle eyebrow="DISTRICT OPERATIONS" title="District Management" description="Compare district caseloads, staffing, service coverage and delayed actions."/>
    <div className="sa-toolbar"><div className="sa-search"><Search size={17}/><input value={districtSearch} onChange={e=>setDistrictSearch(e.target.value)} placeholder="Search district..."/></div><span>{filteredDistricts.length} of 23 districts</span></div>
    <div className="sa-district-grid">{filteredDistricts.map(d=><button className={`sa-district-card ${selectedDistrict===d.name?"selected":""}`} key={d.name} onClick={()=>setSelectedDistrict(d.name)}><div><b>{d.name}</b><span className={d.trend==="up"?"trend-up":d.trend==="down"?"trend-down":"trend-stable"}>{d.trend==="up"?<ArrowUpRight size={15}/>:d.trend==="down"?<ArrowDownRight size={15}/>:<Activity size={15}/>} {d.trend==="up"?"Rising distress":d.trend==="down"?"Improving":"Stable"}</span></div><strong>{d.victims}</strong><small>Registered victims</small><div className="sa-district-stats"><span>Active <b>{d.active}</b></span><span>High risk <b>{d.high+d.critical}</b></span><span>Counsellors <b>{d.counsellors}</b></span></div><div className="sa-progress"><i className={d.support<65?"red":d.support<78?"gold":"green"} style={{width:`${d.support}%`}}/></div><small>{d.support}% support coverage</small></button>)}</div>
    <DistrictDetail district={currentDistrict}/>
  </>;

  const renderRisk = () => <>
    <SectionTitle eyebrow="EARLY WARNING & MONITORING" title="Statewide Risk Map" description="Explore district risk distribution, critical alerts and distress trends."/>
    <div className="sa-risk-legend"><span><i className="critical-dot"/> Critical</span><span><i className="high-dot"/> High</span><span><i className="moderate-dot"/> Moderate</span><span><i className="low-dot"/> Lower risk</span><small>Schematic district view · not a geographic boundary map</small></div>
    <div className="sa-risk-map">{districts.map((d,i)=><button key={d.name} className={`sa-risk-tile ${d.critical>=4?"critical":d.high>=15?"high":d.high>=9?"moderate":"low"} ${selectedDistrict===d.name?"selected":""}`} onClick={()=>setSelectedDistrict(d.name)}><b>{d.name}</b><span>{d.high+d.critical} high/critical</span></button>)}</div>
    <div className="sa-metric-grid sa-risk-metrics"><Metric label="Critical-risk cases" value={criticalCount} note="Immediate attention" icon={Siren} tone="red"/><Metric label="High-risk cases" value={highCount} note="Priority follow-up" icon={AlertTriangle}/><Metric label="Districts with rising trend" value={districts.filter(d=>d.trend==="up").length} note="Monitor closely" icon={TrendingUp} tone="blue"/></div>
    <div className="sa-panel"><div className="sa-panel-heading"><div><h3>{currentDistrict.name} risk summary</h3><p>Select a district tile to inspect its indicators</p></div><span className="sa-risk-pill">{currentDistrict.critical} critical</span></div><DistrictDetail district={currentDistrict}/></div>
    <div className="sa-panel"><h3>Recent high-risk activity</h3><ActivityList/></div>
  </>;

  const renderStaff = () => <>
    <SectionTitle eyebrow="PEOPLE & CAPACITY" title="Counsellors & Staff" description="Review staff deployment, caseloads and district staffing gaps." action={<button className="sa-primary-button" onClick={()=>setShowStaffForm(v=>!v)}><Plus size={16}/> Add staff</button>}/>
    <div className="sa-metric-grid sa-three"><Metric label="Total counsellors" value={total("counsellors")} note="Illustrative district totals" icon={Users}/><Metric label="Active staff records" value={activeStaff.length} note="In this demo list" icon={CheckCircle2} tone="green"/><Metric label="Staff shortage districts" value={districts.filter(d=>d.counsellors<5).length} note="Fewer than 5 counsellors" icon={AlertTriangle} tone="red"/></div>
    {showStaffForm&&<form className="sa-panel sa-staff-form" onSubmit={addStaff}><h3>Add staff record <small>· local demo only</small></h3><input required placeholder="Full name" value={staffForm.name} onChange={e=>setStaffForm({...staffForm,name:e.target.value})}/><select value={staffForm.role} onChange={e=>setStaffForm({...staffForm,role:e.target.value})}><option>Counsellor</option><option>District Administrator</option></select><select value={staffForm.district} onChange={e=>setStaffForm({...staffForm,district:e.target.value})}>{districtNames.map(n=><option key={n}>{n}</option>)}</select><button className="sa-primary-button" type="submit">Save demo record</button></form>}
    <div className="sa-panel sa-table-panel"><div className="sa-panel-heading"><div><h3>Staff directory</h3><p>Demo records · changes stay in this browser session</p></div></div><div className="sa-table-scroll"><table><thead><tr><th>Name / ID</th><th>Role</th><th>District</th><th>Caseload</th><th>Sessions</th><th>Pending follow-ups</th><th>Status</th><th>Actions</th></tr></thead><tbody>{staff.map(person=><tr key={person.id}><td><b>{person.name}</b><small>{person.id}</small></td><td>{person.role}</td><td>{person.district}</td><td>{person.caseload}</td><td>{person.sessions ?? 0}</td><td>{person.followups ?? 0}</td><td><span className={`sa-status ${person.status.toLowerCase()}`}>{person.status}</span></td><td><button className="sa-icon-button" title="Edit staff name" onClick={()=>{const nextName=window.prompt("Update staff name",person.name);if(nextName&&nextName.trim()){setStaff(prev=>prev.map(p=>p.id===person.id?{...p,name:nextName.trim()}:p));record(`Edited staff record ${person.id}`);}}}><Pencil size={15}/></button><button className="sa-icon-button" title="Reassign to selected district" onClick={()=>{setStaff(prev=>prev.map(p=>p.id===person.id?{...p,district:selectedDistrict}:p));record(`Reassigned ${person.id} to ${selectedDistrict}`);}}><MapPin size={16}/></button><button className="sa-icon-button" title="Activate / deactivate" onClick={()=>{setStaff(prev=>prev.map(p=>p.id===person.id?{...p,status:p.status==="Active"?"Inactive":"Active"}:p));record(`Changed status for ${person.id}`);}}><UserX size={16}/></button></td></tr>)}</tbody></table></div></div>
  </>;

  const renderCases = () => <>
    <SectionTitle eyebrow="STATEWIDE CASE REGISTER" title="Case Oversight" description="Filter case records by district, status and risk. Escalate records needing attention."/>
    <div className="sa-filter-bar"><label><Filter size={15}/> District<select value={caseDistrict} onChange={e=>setCaseDistrict(e.target.value)}><option>All districts</option>{districtNames.map(n=><option key={n}>{n}</option>)}</select></label><label>Risk<select value={caseRisk} onChange={e=>setCaseRisk(e.target.value)}><option>All risks</option>{["Critical","High","Moderate","Low"].map(n=><option key={n}>{n}</option>)}</select></label><label>Status<select value={caseStatus} onChange={e=>setCaseStatus(e.target.value)}><option>All statuses</option>{["Active","Pending","Closed"].map(n=><option key={n}>{n}</option>)}</select></label><label>Stage<select value={caseStage} onChange={e=>setCaseStage(e.target.value)}><option>All stages</option>{[...new Set(cases.map(item=>item.stage))].map(n=><option key={n}>{n}</option>)}</select></label><span>{filteredCases.length} cases shown</span></div>
    <div className="sa-panel sa-table-panel"><div className="sa-table-scroll"><table><thead><tr><th>Case ID</th><th>District</th><th>Stage</th><th>Risk</th><th>Status</th><th>Assigned to</th><th>Due date</th><th>Action</th></tr></thead><tbody>{filteredCases.map(c=><tr key={c.id}><td><b>{c.id}</b></td><td>{c.district}</td><td>{c.stage}</td><td><span className={`sa-risk-pill ${riskClass(c.risk)}`}>{c.risk}</span></td><td><span className={`sa-status ${c.status.toLowerCase()}`}>{c.status}</span></td><td>{c.owner}</td><td>{c.due}</td><td><button className="sa-text-button" onClick={()=>setSelectedCaseId(c.id)}>View</button><button className="sa-text-button" onClick={()=>{setCases(prev=>prev.map(item=>item.id===c.id?{...item,status:"Pending"}:item));record(`Escalated case ${c.id} in demo view`);}}>Escalate</button></td></tr>)}</tbody></table></div></div>
    {cases.filter(item=>item.id===selectedCaseId).map(item=><div className="sa-panel" key={item.id}><div className="sa-panel-heading"><div><h3>Case progress · {item.id}</h3><p>{item.district} · {item.stage} · Next hearing / follow-up: {item.due}</p></div><span className={`sa-risk-pill ${riskClass(item.risk)}`}>{item.risk} risk</span></div><div className="sa-district-detail"><div><b>Assigned counsellor</b><p>{item.owner}</p></div><div className="sa-detail-stat"><b>{item.status}</b><small>Case status</small></div><div className="sa-detail-stat"><b>{item.stage}</b><small>Current stage</small></div></div><div className="sa-list-row"><span><b>Case history</b><small>Registration → Risk assessment → {item.stage} → Next follow-up</small></span><FileCheck2 size={17}/></div><p className="sa-muted">Demo case timeline only. Detailed case notes and intervention history require a protected backend record.</p></div>)}
    <div className="sa-panel"><h3>Delayed cases & overdue follow-ups</h3><ActivityList/></div>
  </>;

  const renderInterventions = () => <>
    <SectionTitle eyebrow="SERVICE DELIVERY" title="Interventions & Support" description="Monitor legal, medical, relocation and protection support requests."/>
    <div className="sa-metric-grid sa-three"><Metric label="In progress" value={interventions.filter(i=>i.status==="In progress").length} note="Active interventions" icon={Activity}/><Metric label="Pending" value={interventions.filter(i=>i.status==="Pending").length} note="Awaiting action" icon={Clock3} tone="red"/><Metric label="Completed" value={interventions.filter(i=>i.status==="Completed").length} note="In this demo list" icon={CheckCircle2} tone="green"/></div>
    <div className="sa-panel sa-table-panel"><div className="sa-table-scroll"><table><thead><tr><th>Reference</th><th>District</th><th>Support type</th><th>Priority</th><th>Status</th><th>Update</th></tr></thead><tbody>{interventions.map(item=><tr key={item.id}><td><b>{item.id}</b></td><td>{item.district}</td><td>{item.type}</td><td><span className={`sa-risk-pill ${riskClass(item.need)}`}>{item.need}</span></td><td>{item.status}</td><td><button className="sa-text-button" onClick={()=>{setInterventions(prev=>prev.map(i=>i.id===item.id?{...i,status:i.status==="Completed"?"Pending":"Completed"}:i));record(`Updated intervention ${item.id}`);}}>Toggle status</button></td></tr>)}</tbody></table></div></div>
  </>;

  const renderReports = () => <>
    <SectionTitle eyebrow="INSIGHTS & ACCOUNTABILITY" title="Reports & Analytics" description="Review district performance, risk distribution and service outcomes." action={<div className="sa-report-actions"><button className="sa-secondary-button" onClick={printReport}><FileCheck2 size={16}/> Export PDF</button><button className="sa-primary-button" onClick={exportCsv}><Download size={16}/> Export CSV</button></div>}/>
    <div className="sa-panel"><div className="sa-panel-heading"><div><h3>District support coverage</h3><p>Illustrative service coverage percentage</p></div></div>{[...districts].sort((a,b)=>b.support-a.support).slice(0,10).map(d=><div className="sa-progress-row" key={d.name}><div><span>{d.name}</span><b>{d.support}%</b></div><div className="sa-progress"><i className={d.support<65?"red":d.support<78?"gold":"green"} style={{width:`${d.support}%`}}/></div></div>)}</div>
    <div className="sa-overview-grid"><article className="sa-panel"><h3>Case status distribution</h3><div className="sa-big-number">1,842<small>Illustrative total cases</small></div><div className="sa-progress-row"><div><span>Active</span><b>61%</b></div><div className="sa-progress"><i className="blue" style={{width:"61%"}}/></div></div><div className="sa-progress-row"><div><span>Closed</span><b>27%</b></div><div className="sa-progress"><i className="green" style={{width:"27%"}}/></div></div><div className="sa-progress-row"><div><span>Pending</span><b>12%</b></div><div className="sa-progress"><i className="gold" style={{width:"12%"}}/></div></div></article><article className="sa-panel"><h3>Wellbeing & distress trends</h3><p className="sa-muted">Monthly illustrative trend summary</p><div className="sa-trend-bars">{[42,48,45,53,58,62,57,68,72,66,75,81].map((v,i)=><div key={i}><i style={{height:`${v}%`}}/><small>{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}</small></div>)}</div></article></div>
    <div className="sa-panel"><h3>Reporting periods</h3><div className="sa-period-buttons">{["Monthly","Quarterly","Yearly"].map(p=><button key={p} onClick={()=>record(`Selected ${p.toLowerCase()} report period`)}>{p}</button>)}</div><p className="sa-muted">PDF uses the browser print dialog (choose “Save as PDF”). CSV downloads the illustrative district summary.</p></div>
  </>;

  const renderResources = () => <>
    <SectionTitle eyebrow="CAPACITY & EQUITY" title="Resource Allocation" description="Identify support gaps and record proposed resource allocations."/>
    <div className="sa-overview-grid"><div className="sa-panel"><h3>District support gaps</h3>{[...districts].sort((a,b)=>a.support-b.support).slice(0,8).map(d=><div className="sa-progress-row" key={d.name}><div><span>{d.name}</span><b>{d.support}%</b></div><div className="sa-progress"><i className={d.support<65?"red":d.support<78?"gold":"green"} style={{width:`${d.support}%`}}/></div></div>)}</div><div className="sa-panel"><h3>Propose allocation</h3><form className="sa-allocation-form" onSubmit={e=>{e.preventDefault();setResourceRequests(p=>[{district:resourceDistrict,type:resourceAmount,date:new Date().toLocaleDateString()},...p]);record(`Proposed ${resourceAmount} for ${resourceDistrict}`);}}><label>District<select value={resourceDistrict} onChange={e=>setResourceDistrict(e.target.value)}>{districtNames.map(n=><option key={n}>{n}</option>)}</select></label><label>Resource<select value={resourceAmount} onChange={e=>setResourceAmount(e.target.value)}>{["Additional counsellor","Legal aid capacity","Medical support","Safe relocation support","Emergency protection funds"].map(n=><option key={n}>{n}</option>)}</select></label><button className="sa-primary-button"><Plus size={16}/> Record proposal</button></form><small className="sa-muted">This records a local proposal only; it does not transfer funds or assign real resources.</small></div></div>
    <div className="sa-panel"><h3>Allocation proposals</h3>{resourceRequests.length?resourceRequests.map((r,i)=><div className="sa-list-row" key={i}><span><b>{r.type}</b><small>{r.district} · {r.date}</small></span><span className="sa-status pending">Proposed</span></div>):<p className="sa-muted">No proposals recorded in this session.</p>}</div>
  </>;

  const renderNotifications = () => <>
    <SectionTitle eyebrow="ACTION CENTRE" title="Notifications & Escalations" description="Critical district alerts, overdue work and escalated cases."/>
    <div className="sa-alert-list">{[{id:"AL-901",title:"Critical-risk cases require review",detail:"Kolkata · 6 critical cases in the demo dataset",level:"Critical"},{id:"AL-902",title:"Support coverage below threshold",detail:"Jhargram · illustrative coverage at 57%",level:"High"},{id:"AL-903",title:"Delayed case follow-ups",detail:"Murshidabad · 11 delayed items in sample data",level:"High"},{id:"AL-904",title:"District staffing gap",detail:"Kalimpong · limited counsellor availability",level:"Moderate"}].map(a=><article className={`sa-alert-card ${riskClass(a.level)}`} key={a.id}><div><span className={`sa-risk-pill ${riskClass(a.level)}`}>{a.level}</span><h3>{a.title}</h3><p>{a.detail}</p><small>{a.id} · Illustrative alert</small></div><button className="sa-secondary-button" disabled={alertRead.includes(a.id)} onClick={()=>{setAlertRead(p=>[...p,a.id]);record(`Marked alert ${a.id} as reviewed`);}}>{alertRead.includes(a.id)?"Reviewed":"Mark reviewed"}</button></article>)}</div>
  </>;

  const renderUsers = () => <>
    <SectionTitle eyebrow="IDENTITY & ACCESS" title="User Management" description="Review sample administrator and counsellor access records."/>
    <div className="sa-panel sa-table-panel"><div className="sa-table-scroll"><table><thead><tr><th>User</th><th>Role</th><th>District</th><th>Status</th><th>Access scope</th></tr></thead><tbody>{staff.map(s=><tr key={s.id}><td><b>{s.name}</b><small>{s.id}</small></td><td>{s.role}</td><td>{s.district}</td><td><span className={`sa-status ${s.status.toLowerCase()}`}>{s.status}</span></td><td>{s.role==="District Administrator"?"District only":"Assigned cases"}</td></tr>)}</tbody></table></div></div>
    <div className="sa-panel sa-security-note"><ShieldCheck size={22}/><div><b>Access control is a preview</b><p>Real account creation, role permissions, activation and deactivation require a server-side identity and authorization service. The current project backend does not expose those endpoints.</p></div></div>
  </>;

  const renderAnnouncements = () => <>
    <SectionTitle eyebrow="STATE COMMUNICATIONS" title="Statewide Announcements" description="Compose a sample notice for all districts or a selected district."/>
    <form className="sa-panel sa-announcement-form" onSubmit={e=>{e.preventDefault();if(!announcement.trim())return;setAnnouncements(p=>[{message:announcement.trim(),district:announcementDistrict,date:new Date().toLocaleString()},...p]);record(`Published demo announcement to ${announcementDistrict}`);setAnnouncement("");}}><label>Audience<select value={announcementDistrict} onChange={e=>setAnnouncementDistrict(e.target.value)}><option>All districts</option>{districtNames.map(n=><option key={n}>{n}</option>)}</select></label><label>Announcement<textarea required rows="4" placeholder="Write a scheme update, policy notice or administrative instruction..." value={announcement} onChange={e=>setAnnouncement(e.target.value)}/></label><button className="sa-primary-button"><Megaphone size={16}/> Publish demo announcement</button><small className="sa-muted">Visible only in this dashboard session; no real messages are sent.</small></form>
    <div className="sa-panel"><h3>Published notices</h3>{announcements.length?announcements.map((a,i)=><div className="sa-list-row" key={i}><span><b>{a.message}</b><small>{a.district} · {a.date}</small></span><Megaphone size={18}/></div>):<p className="sa-muted">No announcements created yet.</p>}</div>
  </>;

  const renderAudit = () => <>
    <SectionTitle eyebrow="GOVERNANCE & TRUST" title="Audit & Security" description="Illustrative activity log for actions taken in this demo dashboard."/>
    <div className="sa-metric-grid sa-three"><Metric label="Session log entries" value={auditLog.length} note="Local demo actions" icon={FileCheck2}/><Metric label="Access alerts" value="0" note="No live monitoring connected" icon={ShieldCheck} tone="green"/><Metric label="Security status" value="Preview" note="Not a production security console" icon={ShieldCheck} tone="blue"/></div>
    <div className="sa-panel"><div className="sa-panel-heading"><div><h3>Administrative activity log</h3><p>Most recent actions first · stored only in component state</p></div></div>{auditLog.map((entry,i)=><div className="sa-list-row" key={i}><span>{entry}</span><Clock3 size={16}/></div>)}</div>
    <div className="sa-panel sa-security-note"><ShieldCheck size={22}/><div><b>Production security requirements</b><p>Before real deployment, add authenticated state-admin accounts, server-side role checks, immutable audit storage, encrypted transport and case-level access logging. Do not use this demo entry point for sensitive records.</p></div></div>
  </>;

  const renderSettings = () => <>
    <SectionTitle eyebrow="PREFERENCES" title="Settings" description="Configure this dashboard preview."/>
    <div className="sa-panel sa-settings-row"><div><b>Appearance</b><p>Switch between light and dark dashboard themes.</p></div><button className="sa-secondary-button" onClick={onToggleTheme}>{theme==="dark"?<Sun size={17}/>:<Moon size={17}/>} {theme==="dark"?"Light mode":"Dark mode"}</button></div>
    <div className="sa-panel sa-settings-row"><div><b>State context</b><p>West Bengal · India</p></div><span className="sa-demo-tag">Preview configuration</span></div>
  </>;

  const renderers = { overview:renderOverview, districts:renderDistricts, risk:renderRisk, staff:renderStaff, cases:renderCases, interventions:renderInterventions, reports:renderReports, resources:renderResources, notifications:renderNotifications, users:renderUsers, announcements:renderAnnouncements, audit:renderAudit, settings:renderSettings };
  const activeTitle = navItems.find(([key])=>key===section)?.[1] || "State Overview";

  return <div className={`state-admin-shell ${theme==="dark"?"sa-dark":""}`}>
    <aside className={`sa-sidebar ${mobileNav?"open":""}`}>
      <div className="sa-brand"><div className="sa-brand-icon"><Landmark size={23}/></div><div><b>STATE ADMINISTRATOR</b><small>NirbhayMind · West Bengal</small></div><button className="sa-close-nav" onClick={()=>setMobileNav(false)}><X size={18}/></button></div>
      <nav className="sa-nav">{navItems.map(([key,label,Icon])=><button key={key} className={section===key?"active":""} onClick={()=>openSection(key)}><Icon size={19}/><span>{label}</span></button>)}</nav>
      <div className="sa-sidebar-bottom"><button onClick={onToggleTheme}>{theme==="dark"?<Sun size={18}/>:<Moon size={18}/>} {theme==="dark"?"Light mode":"Dark mode"}</button><button onClick={onLogout}><LogOut size={18}/> Exit demo</button></div>
    </aside>
    {mobileNav&&<button className="sa-mobile-backdrop" aria-label="Close navigation" onClick={()=>setMobileNav(false)}/>}
    <main className="sa-main">
      <header className="sa-topbar"><button className="sa-mobile-menu" onClick={()=>setMobileNav(true)}><Menu size={21}/></button><div><span>WEST BENGAL / STATE ADMINISTRATION</span><h1>{activeTitle}</h1></div><div className="sa-top-actions"><div className="sa-global-search"><Search size={16}/><input placeholder="Search districts..." value={globalSearch} onChange={e=>{setGlobalSearch(e.target.value);setDistrictSearch(e.target.value);}} onKeyDown={e=>{if(e.key==="Enter")openSection("districts");}}/></div><span className="sa-admin-avatar">SA</span></div></header>
      <div className="sa-demo-banner"><AlertTriangle size={16}/><span><b>DEMO MODE</b> — All dashboard figures and records are illustrative sample data, not live government or case records.</span></div>
      <div className="sa-content">{renderers[section]()}</div>
      <footer className="sa-footer">NirbhayMind · State Administrator Preview <span>West Bengal, India</span></footer>
    </main>
  </div>;
}

function DistrictTable({ rows, onSelect }) {
  return <div className="sa-table-scroll"><table><thead><tr><th>District</th><th>Victims</th><th>Active cases</th><th>High risk</th><th>Counsellors</th><th>Coverage</th></tr></thead><tbody>{rows.map(d=><tr key={d.name}><td><button className="sa-table-link" onClick={()=>onSelect(d.name)}>{d.name}</button></td><td>{d.victims}</td><td>{d.active}</td><td>{d.high+d.critical}</td><td>{d.counsellors}</td><td><span className={d.support<65?"sa-low-coverage":""}>{d.support}%</span></td></tr>)}</tbody></table></div>;
}

function DistrictDetail({ district }) {
  return <div className="sa-district-detail"><div><span>Selected district</span><h3>{district.name}</h3><p>{district.victims} registered victims · {district.active} active cases</p></div><div className="sa-detail-stat"><b>{district.high+district.critical}</b><small>High / critical</small></div><div className="sa-detail-stat"><b>{district.counsellors}</b><small>Counsellors</small></div><div className="sa-detail-stat"><b>{district.support}%</b><small>Support coverage</small></div><div className="sa-detail-stat"><b>{district.delay}</b><small>Delayed items</small></div></div>;
}

function ActivityList() {
  return <div className="sa-activity-list">{[{id:"WB-26081",district:"Kolkata",text:"Critical-risk review required",time:"Today · 10:20 AM"},{id:"WB-26074",district:"Murshidabad",text:"Legal support follow-up overdue",time:"Today · 09:10 AM"},{id:"WB-26052",district:"South 24 Parganas",text:"Medical referral awaiting assignment",time:"Yesterday · 04:35 PM"}].map(item=><div className="sa-list-row" key={item.id}><span><b>{item.id} · {item.district}</b><small>{item.text}</small></span><small>{item.time}</small></div>)}</div>;
}

export default StateAdministratorDashboard;
