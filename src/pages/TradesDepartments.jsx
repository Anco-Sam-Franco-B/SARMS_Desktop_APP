import React, { useCallback, useMemo, useState } from "react";
import {
  Building2, GraduationCap, Users, UserCheck, Search, Plus, Download,
  Pencil, Trash2, X, Filter, ChevronLeft, ChevronRight,
  TrendingUp, ChartColumn, ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, Legend, AreaChart, Area,
} from "recharts";

const COLORS = ["#2563eb", "#0d9488", "#8b5cf6", "#f59e0b", "#ec4899", "#64748b"];

const initialDepartments = [
  { id: 1, code: "ICT", name: "Information & Communication Technology", head: "Jean Claude", description: "Computing, software and digital systems", status: "Active" },
  { id: 2, code: "ENG", name: "Engineering", head: "Marie Claire", description: "Electrical and construction engineering", status: "Active" },
  { id: 3, code: "BUS", name: "Business Studies", head: "Patrick", description: "Business, finance and administration", status: "Active" },
  { id: 4, code: "HOS", name: "Hospitality", head: "Beata", description: "Hospitality and tourism services", status: "Active" },
];

const initialTrades = [
  { id: 1, code: "SD", name: "Software Development", departmentId: 1, level: "Level 3", coordinator: "Eric", capacity: 80, students: 68, teachers: 5, status: "Active" },
  { id: 2, code: "NIT", name: "Networking & Internet Technology", departmentId: 1, level: "Level 4", coordinator: "Alice", capacity: 60, students: 49, teachers: 4, status: "Active" },
  { id: 3, code: "ELC", name: "Electrical Technology", departmentId: 2, level: "Level 4", coordinator: "David", capacity: 70, students: 61, teachers: 6, status: "Active" },
  { id: 4, code: "BDC", name: "Building Construction", departmentId: 2, level: "Level 3", coordinator: "Emmanuel", capacity: 65, students: 54, teachers: 5, status: "Active" },
  { id: 5, code: "ACC", name: "Accounting", departmentId: 3, level: "Level 4", coordinator: "Diane", capacity: 75, students: 70, teachers: 4, status: "Active" },
  { id: 6, code: "HRS", name: "Hotel & Restaurant Services", departmentId: 4, level: "Level 3", coordinator: "Aline", capacity: 55, students: 42, teachers: 4, status: "Active" },
];

const initialTeachers = ["Eric", "Alice", "David", "Emmanuel", "Diane", "Aline", "Jean Claude", "Marie Claire", "Patrick", "Beata"];
const emptyDepartment = { code: "", name: "", head: "", description: "", status: "Active" };
const emptyTrade = { code: "", name: "", departmentId: "", level: "Level 3", coordinator: "", capacity: 40, students: 0, teachers: 0, status: "Active" };

function StatCard({ title, value, note, icon: Icon, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    teal: "bg-teal-50 text-teal-700",
    violet: "bg-violet-50 text-violet-700",
    amber: "bg-amber-50 text-amber-700",
  };
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{note}</p>
        </div>
        <div className={`rounded-xl p-3 ${tones[tone]}`}><Icon size={21} /></div>
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const style = status === "Active" ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}>{status}</span>;
}

function Modal({ title, onClose, children, onSubmit, submitLabel = "Save changes" }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
          <h2 className="text-lg font-bold text-slate-900">{title}</h2>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close"><X size={19} /></button>
        </div>
        <form onSubmit={onSubmit} className="space-y-4 p-6">
          {children}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
            <button className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">{submitLabel}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>{children}</label>;
}
const inputClass = "w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function DepartmentModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || emptyDepartment);
  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  return <Modal title={initial?.id ? "Edit department" : "Add department"} onClose={onClose} onSubmit={e => { e.preventDefault(); onSave(form); }}>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Department code"><input required className={inputClass} value={form.code} onChange={e => update("code", e.target.value.toUpperCase())} placeholder="e.g. ICT" /></Field>
      <Field label="Department head"><input className={inputClass} value={form.head} onChange={e => update("head", e.target.value)} placeholder="Head of department" /></Field>
    </div>
    <Field label="Department name"><input required className={inputClass} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Enter department name" /></Field>
    <Field label="Description"><textarea rows={3} className={inputClass} value={form.description} onChange={e => update("description", e.target.value)} placeholder="Department responsibilities and scope" /></Field>
    <Field label="Status"><select className={inputClass} value={form.status} onChange={e => update("status", e.target.value)}><option>Active</option><option>Archived</option></select></Field>
  </Modal>;
}

function TradeModal({ initial, departments, onClose, onSave }) {
  const [form, setForm] = useState(initial || emptyTrade);
  const update = (key, value) => setForm(prev => ({ ...prev, [key]: value }));
  return <Modal title={initial?.id ? "Edit trade / programme" : "Add trade / programme"} onClose={onClose} onSubmit={e => { e.preventDefault(); onSave({ ...form, capacity: Number(form.capacity), students: Number(form.students), teachers: Number(form.teachers), departmentId: Number(form.departmentId) }); }}>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Trade code"><input required className={inputClass} value={form.code} onChange={e => update("code", e.target.value.toUpperCase())} placeholder="e.g. SD" /></Field>
      <Field label="Qualification level"><select className={inputClass} value={form.level} onChange={e => update("level", e.target.value)}>{["Level 3", "Level 4", "Level 5", "Level 6"].map(x => <option key={x}>{x}</option>)}</select></Field>
    </div>
    <Field label="Trade / programme name"><input required className={inputClass} value={form.name} onChange={e => update("name", e.target.value)} placeholder="Enter trade name" /></Field>
    <Field label="Department"><select required className={inputClass} value={form.departmentId} onChange={e => update("departmentId", e.target.value)}><option value="">Select department</option>{departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select></Field>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Trade coordinator"><select className={inputClass} value={form.coordinator} onChange={e => update("coordinator", e.target.value)}><option value="">Unassigned</option>{initialTeachers.map(t => <option key={t}>{t}</option>)}</select></Field>
      <Field label="Student capacity"><input type="number" min="1" required className={inputClass} value={form.capacity} onChange={e => update("capacity", e.target.value)} /></Field>
      <Field label="Enrolled students (demo)"><input type="number" min="0" className={inputClass} value={form.students} onChange={e => update("students", e.target.value)} /></Field>
      <Field label="Assigned teachers (demo)"><input type="number" min="0" className={inputClass} value={form.teachers} onChange={e => update("teachers", e.target.value)} /></Field>
    </div>
    <Field label="Status"><select className={inputClass} value={form.status} onChange={e => update("status", e.target.value)}><option>Active</option><option>Archived</option></select></Field>
  </Modal>;
}

function ChartCard({ title, subtitle, children }) {
  return <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
    <div className="mb-4"><h3 className="font-bold text-slate-900">{title}</h3><p className="mt-1 text-xs text-slate-500">{subtitle}</p></div>
    <div className="h-72">{children}</div>
  </section>;
}

export default function TradesDepartments() {
  const [departments, setDepartments] = useState(initialDepartments);
  const [trades, setTrades] = useState(initialTrades);
  const [tab, setTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const pageSize = 6;

  const departmentName = useCallback(id => departments.find(d => d.id === Number(id))?.name || "Unassigned", [departments]);
  const totalStudents = trades.reduce((sum, t) => sum + Number(t.students || 0), 0);
  const totalTeachers = trades.reduce((sum, t) => sum + Number(t.teachers || 0), 0);
  const capacity = trades.reduce((sum, t) => sum + Number(t.capacity || 0), 0);
  const utilization = capacity ? Math.round(totalStudents / capacity * 100) : 0;

  const filteredTrades = useMemo(() => trades.filter(t => {
    const q = search.toLowerCase();
    const matchesSearch = `${t.name} ${t.code} ${departmentName(t.departmentId)}`.toLowerCase().includes(q);
    return matchesSearch && (departmentFilter === "all" || t.departmentId === Number(departmentFilter)) && (statusFilter === "all" || t.status === statusFilter);
  }), [trades, departmentName, search, departmentFilter, statusFilter]);
  const filteredDepartments = useMemo(() => departments.filter(d => `${d.name} ${d.code} ${d.head}`.toLowerCase().includes(search.toLowerCase()) && (statusFilter === "all" || d.status === statusFilter)), [departments, search, statusFilter]);
  const rows = tab === "departments" ? filteredDepartments : filteredTrades;
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const pagedRows = rows.slice((page - 1) * pageSize, page * pageSize);

  const departmentChart = departments.map(d => ({
    name: d.code,
    students: trades.filter(t => t.departmentId === d.id).reduce((s, t) => s + Number(t.students), 0),
    trades: trades.filter(t => t.departmentId === d.id).length,
  }));
  const tradeChart = trades.map(t => ({ name: t.code, students: Number(t.students), capacity: Number(t.capacity) }));
  const levelChart = ["Level 3", "Level 4", "Level 5", "Level 6"].map(level => ({
    name: level, students: trades.filter(t => t.level === level).reduce((s, t) => s + Number(t.students), 0),
  }));
  const genderData = [{ name: "Male", value: 470 }, { name: "Female", value: 380 }];

  const openDepartment = (type, item) => setModal({ type, item });
  const saveDepartment = form => {
    const duplicate = departments.some(d => d.code.toLowerCase() === form.code.trim().toLowerCase() && d.id !== form.id);
    if (duplicate) return window.alert("A department with this code already exists.");
    if (form.id) setDepartments(prev => prev.map(d => d.id === form.id ? { ...form, code: form.code.trim() } : d));
    else setDepartments(prev => [...prev, { ...form, id: Date.now(), code: form.code.trim() }]);
    setModal(null);
  };
  const saveTrade = form => {
    const duplicate = trades.some(t => t.code.toLowerCase() === form.code.trim().toLowerCase() && t.id !== form.id);
    if (duplicate) return window.alert("A trade with this code already exists.");
    if (form.id) setTrades(prev => prev.map(t => t.id === form.id ? { ...form, code: form.code.trim() } : t));
    else setTrades(prev => [...prev, { ...form, id: Date.now(), code: form.code.trim() }]);
    setModal(null);
  };
  const removeDepartment = id => {
    if (trades.some(t => t.departmentId === id)) return window.alert("Move or archive the department's trades before deleting this department.");
    if (window.confirm("Delete this department?")) setDepartments(prev => prev.filter(d => d.id !== id));
  };
  const removeTrade = id => {
    if (window.confirm("Delete this trade from the demo list?")) setTrades(prev => prev.filter(t => t.id !== id));
  };
  const exportCsv = () => {
    const data = tab === "departments" ? filteredDepartments.map(d => [d.code, d.name, d.head, d.status]) : filteredTrades.map(t => [t.code, t.name, departmentName(t.departmentId), t.level, t.coordinator, t.students, t.capacity, t.status]);
    const headers = tab === "departments" ? ["Code", "Department", "Head", "Status"] : ["Code", "Trade", "Department", "Level", "Coordinator", "Students", "Capacity", "Status"];
    const csv = [headers, ...data].map(row => row.map(v => `"${String(v ?? "").replaceAll('"', '""')}"`).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
    const a = document.createElement("a"); a.href = url; a.download = `${tab}-export.csv`; a.click(); URL.revokeObjectURL(url);
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: ChartColumn },
    { id: "departments", label: "Departments", icon: Building2 },
    { id: "trades", label: "Trades / Programmes", icon: GraduationCap },
    { id: "analytics", label: "Analytics", icon: TrendingUp },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500"><span>Academics</span><ChevronRight size={14} /><span className="text-blue-700">Trades & Departments</span></div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Trades & Departments</h1>
            <p className="mt-1 text-sm text-slate-500">Manage academic departments, TVET trades, programmes and enrollment distribution.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button onClick={exportCsv} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"><Download size={17} /> Export CSV</button>
            <button onClick={() => openDepartment(tab === "departments" ? "department" : "trade", null)} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"><Plus size={17} /> {tab === "departments" ? "Add department" : "Add trade"}</button>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Departments" value={departments.length} note={`${departments.filter(d => d.status === "Active").length} active departments`} icon={Building2} tone="blue" />
          <StatCard title="Trades / programmes" value={trades.length} note={`${trades.filter(t => t.status === "Active").length} active programmes`} icon={GraduationCap} tone="violet" />
          <StatCard title="Enrolled students" value={totalStudents.toLocaleString()} note="Across all listed trades" icon={Users} tone="teal" />
          <StatCard title="Capacity utilization" value={`${utilization}%`} note={`${totalTeachers} teacher assignments (demo)`} icon={UserCheck} tone="amber" />
        </div>

        <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
          {tabs.map(item => { const Icon = item.icon; return <button key={item.id} onClick={() => { setTab(item.id); setPage(1); setSearch(""); }} className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${tab === item.id ? "bg-blue-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100"}`}><Icon size={16} />{item.label}</button>; })}
        </div>

        {(tab === "overview" || tab === "analytics") && <div className="grid gap-5 xl:grid-cols-2">
          <ChartCard title="Student enrollment by department" subtitle="Current illustrative enrollment totals">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={departmentChart} margin={{ top: 8, right: 10, left: -18, bottom: 4 }}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tickLine={false} axisLine={false} /><YAxis tickLine={false} axisLine={false} /><Tooltip /><Bar dataKey="students" name="Students" fill="#2563eb" radius={[6, 6, 0, 0]} /></BarChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Enrollment by qualification level" subtitle="Students grouped by programme level">
            <ResponsiveContainer width="100%" height="100%"><AreaChart data={levelChart} margin={{ top: 8, right: 10, left: -18, bottom: 4 }}><defs><linearGradient id="levelFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0d9488" stopOpacity={0.25} /><stop offset="95%" stopColor="#0d9488" stopOpacity={0.02} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tickLine={false} axisLine={false} /><YAxis tickLine={false} axisLine={false} /><Tooltip /><Area type="monotone" dataKey="students" name="Students" stroke="#0d9488" fill="url(#levelFill)" strokeWidth={3} /></AreaChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Trade enrollment and capacity" subtitle="Compare current enrollment against configured capacity">
            <ResponsiveContainer width="100%" height="100%"><BarChart data={tradeChart} margin={{ top: 8, right: 10, left: -18, bottom: 4 }}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" tickLine={false} axisLine={false} /><YAxis tickLine={false} axisLine={false} /><Tooltip /><Legend /><Bar dataKey="students" name="Enrolled" fill="#2563eb" radius={[5, 5, 0, 0]} /><Bar dataKey="capacity" name="Capacity" fill="#cbd5e1" radius={[5, 5, 0, 0]} /></BarChart></ResponsiveContainer>
          </ChartCard>
          <ChartCard title="Student gender distribution" subtitle="Illustrative school-wide breakdown">
            <ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={genderData} dataKey="value" nameKey="name" cx="50%" cy="48%" innerRadius={65} outerRadius={100} paddingAngle={4}>{genderData.map((entry, i) => <Cell key={entry.name} fill={COLORS[i]} />)}</Pie><Tooltip /><Legend verticalAlign="bottom" /></PieChart></ResponsiveContainer>
          </ChartCard>
        </div>}

        {tab === "overview" && <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between"><div><h3 className="font-bold text-slate-900">Department directory</h3><p className="text-xs text-slate-500">Department ownership and programme counts</p></div><button onClick={() => setTab("departments")} className="text-sm font-semibold text-blue-700">View all <ArrowUpRight className="inline" size={14} /></button></div>
            <div className="divide-y divide-slate-100">{departments.map(d => <div key={d.id} className="flex items-center justify-between gap-3 py-3"><div className="flex min-w-0 items-center gap-3"><div className="rounded-xl bg-blue-50 p-2.5 text-blue-700"><Building2 size={18} /></div><div className="min-w-0"><p className="truncate text-sm font-semibold text-slate-800">{d.name}</p><p className="text-xs text-slate-500">{d.code} · {trades.filter(t => t.departmentId === d.id).length} trades · Head: {d.head || "Not assigned"}</p></div></div><StatusPill status={d.status} /></div>)}</div>
          </section>
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><h3 className="font-bold text-slate-900">Capacity overview</h3><p className="mt-1 text-xs text-slate-500">Enrollment compared with total trade capacity</p><div className="mt-6 flex items-end justify-between"><span className="text-4xl font-bold text-slate-900">{utilization}%</span><span className="text-sm text-slate-500">{totalStudents} / {capacity} seats</span></div><div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-blue-600" style={{ width: `${Math.min(utilization, 100)}%` }} /></div><div className="mt-5 space-y-3 text-sm"><div className="flex justify-between"><span className="text-slate-500">Available capacity</span><strong className="text-slate-800">{Math.max(capacity - totalStudents, 0)}</strong></div><div className="flex justify-between"><span className="text-slate-500">Total programmes</span><strong className="text-slate-800">{trades.length}</strong></div><div className="flex justify-between"><span className="text-slate-500">Assigned teachers</span><strong className="text-slate-800">{totalTeachers}</strong></div></div></section>
        </div>}

        {(tab === "departments" || tab === "trades") && <>
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
            <div className="relative flex-1"><Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} /><input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder={tab === "departments" ? "Search departments, codes or heads..." : "Search trades, codes or departments..."} className={`${inputClass} pl-10`} /></div>
            {tab === "trades" && <select value={departmentFilter} onChange={e => { setDepartmentFilter(e.target.value); setPage(1); }} className={`${inputClass} lg:max-w-xs`}><option value="all">All departments</option>{departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}</select>}
            <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }} className={`${inputClass} lg:max-w-44`}><option value="all">All statuses</option><option>Active</option><option>Archived</option></select>
            <button onClick={() => { setSearch(""); setDepartmentFilter("all"); setStatusFilter("all"); setPage(1); }} className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"><Filter size={16} /> Reset</button>
          </div>
          <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4"><div><h3 className="font-bold text-slate-900">{tab === "departments" ? "Departments" : "Trades & programmes"}</h3><p className="mt-0.5 text-xs text-slate-500">{rows.length} records found</p></div><button onClick={() => openDepartment(tab === "departments" ? "department" : "trade", null)} className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"><Plus size={16} /> Add new</button></div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500"><tr>{tab === "departments" ? <><th className="px-5 py-3">Department</th><th className="px-5 py-3">Head</th><th className="px-5 py-3">Trades</th><th className="px-5 py-3">Students</th><th className="px-5 py-3">Status</th></> : <><th className="px-5 py-3">Trade / programme</th><th className="px-5 py-3">Department</th><th className="px-5 py-3">Level</th><th className="px-5 py-3">Coordinator</th><th className="px-5 py-3">Enrollment</th><th className="px-5 py-3">Status</th></>}<th className="px-5 py-3 text-right">Actions</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {pagedRows.map(item => tab === "departments" ? <tr key={item.id} className="hover:bg-slate-50/70"><td className="px-5 py-4"><div className="font-semibold text-slate-900">{item.name}</div><div className="text-xs text-slate-500">{item.code} · {item.description}</div></td><td className="px-5 py-4 text-slate-600">{item.head || "—"}</td><td className="px-5 py-4 text-slate-600">{trades.filter(t => t.departmentId === item.id).length}</td><td className="px-5 py-4 text-slate-600">{trades.filter(t => t.departmentId === item.id).reduce((s,t) => s + Number(t.students),0)}</td><td className="px-5 py-4"><StatusPill status={item.status} /></td><td className="px-5 py-4"><div className="flex justify-end gap-1"><button title="Edit" onClick={() => openDepartment("department", item)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"><Pencil size={16} /></button><button title="Delete" onClick={() => removeDepartment(item.id)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button></div></td></tr> : <tr key={item.id} className="hover:bg-slate-50/70"><td className="px-5 py-4"><div className="font-semibold text-slate-900">{item.name}</div><div className="text-xs text-slate-500">{item.code}</div></td><td className="px-5 py-4 text-slate-600">{departmentName(item.departmentId)}</td><td className="px-5 py-4 text-slate-600">{item.level}</td><td className="px-5 py-4 text-slate-600">{item.coordinator || "Unassigned"}</td><td className="px-5 py-4"><div className="font-medium text-slate-800">{item.students} / {item.capacity}</div><div className="mt-1 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-blue-600" style={{ width: `${Math.min(item.capacity ? item.students / item.capacity * 100 : 0, 100)}%` }} /></div></td><td className="px-5 py-4"><StatusPill status={item.status} /></td><td className="px-5 py-4"><div className="flex justify-end gap-1"><button title="Edit" onClick={() => openDepartment("trade", item)} className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"><Pencil size={16} /></button><button title="Delete" onClick={() => removeTrade(item.id)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button></div></td></tr>)}
                  {pagedRows.length === 0 && <tr><td colSpan={7} className="px-5 py-12 text-center text-slate-500">No records match your filters.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="flex flex-col gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs text-slate-500">Showing {rows.length ? (page - 1) * pageSize + 1 : 0}–{Math.min(page * pageSize, rows.length)} of {rows.length} records</p><div className="flex items-center gap-2"><button disabled={page <= 1} onClick={() => setPage(p => p - 1)} className="rounded-lg border border-slate-300 p-2 text-slate-600 disabled:opacity-40"><ChevronLeft size={16} /></button><span className="text-sm text-slate-600">Page {page} of {pages}</span><button disabled={page >= pages} onClick={() => setPage(p => p + 1)} className="rounded-lg border border-slate-300 p-2 text-slate-600 disabled:opacity-40"><ChevronRight size={16} /></button></div></div>
          </section>
        </>}

        {tab === "analytics" && <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5"><div className="flex gap-3"><div className="rounded-xl bg-white p-2 text-blue-700"><TrendingUp size={20} /></div><div><h3 className="font-bold text-slate-900">Analytics interpretation</h3><p className="mt-1 text-sm leading-6 text-slate-600">Use department and trade enrollment alongside available capacity to identify programmes that may need additional classrooms, teachers or equipment. Connect the analytics to actual enrollment, teacher allocation and assessment records before using them for school decisions.</p></div></div></section>}

        <div className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 sm:flex-row"><span>SARMS · Trades & Departments Management</span><span>Academic structure · Sample data for UI demonstration</span></div>
      </div>

      {modal?.type === "department" && <DepartmentModal initial={modal.item} onClose={() => setModal(null)} onSave={saveDepartment} />}
      {modal?.type === "trade" && <TradeModal initial={modal.item} departments={departments} onClose={() => setModal(null)} onSave={saveTrade} />}
    </div>
  );
}
