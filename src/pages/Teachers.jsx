import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Filter,
  UserRound,
  School,
  Check,
  ClipboardList,
  BarChart3,
  Clock3,
  Layers3,
  Edit3,
} from "lucide-react";

import { schoolAPI } from "../services/school";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  AreaChart,
  Area,
} from "recharts";

/*
 * SARMS Teachers Management
 * Demo data is stored in React state. Replace the state handlers with API calls
 * when connecting this page to the Node.js/PostgreSQL backend.
 */

const classes = [
  "S1 A", "S1 B", "S2 A", "S2 B",
  "S3 A", "S3 B", "S4 A", "S4 B",
  "S5 A", "S5 B", "S6 A", "S6 B",
];

const subjects = [
  "Mathematics",
  "Biology",
  "Chemistry",
  "Physics",
  "English",
  "Kinyarwanda",
  "History",
  "Geography",
  "Computer Science",
  "Economics",
  "Entrepreneurship",
  "French",
];

const classLevel = (className = "") => className.split(" ")[0] || "Other";
const COLORS = ["#2563eb", "#0d9488", "#8b5cf6", "#f59e0b", "#ec4899", "#64748b"];

const emptyTeacher = {
  employeeNo: "",
  firstName: "",
  lastName: "",
  gender: "Male",
  email: "",
  phone: "",
  qualification: "Bachelor's Degree",
  specialization: "",
  hireDate: "",
  status: "Active",
  assignments: [],
};

const emptyAssignment = {
  teacherId: "",
  subject: "",
  className: "",
  periodsPerWeek: 4,
  academicYear: "2026",
  status: "Active",
};

const staffStatusToUi = (value) =>
  value === "on_leave" ? "On Leave" : value === "inactive" || value === "terminated" ? "Inactive" : "Active";

const staffStatusToDb = (value) =>
  value === "On Leave" ? "on_leave" : value === "Inactive" ? "inactive" : "active";

const toUiStaff = (row) => ({
  id: row.id,
  employeeNo: row.staff_number || "",
  firstName: row.first_name || "",
  lastName: row.last_name || "",
  gender: row.gender ? row.gender.charAt(0).toUpperCase() + row.gender.slice(1) : "Male",
  email: row.email || "",
  phone: row.phone || "",
  qualification: row.qualification || "",
  specialization: row.specialization || "",
  hireDate: row.hire_date ? String(row.hire_date).slice(0, 10) : "",
  status: staffStatusToUi(row.status),
  assignments: [],
});

const toApiStaff = (form) => ({
  staff_number: String(form.employeeNo || "").trim(),
  first_name: String(form.firstName || "").trim(),
  last_name: String(form.lastName || "").trim(),
  gender: (form.gender || "Male").toLowerCase(),
  email: form.email || null,
  phone: form.phone || null,
  qualification: form.qualification || null,
  specialization: form.specialization || null,
  hire_date: form.hireDate || null,
  status: staffStatusToDb(form.status),
});

const toUiAllocation = (row) => ({
  id: row.id,
  subject: row.subject || "",
  className: row.class_name || "",
  periodsPerWeek: row.periods_per_week ?? 4,
  academicYear: row.academic_year || "",
  status: row.status || "Active",
  teacherId: row.staff_id,
});

function StatCard({ title, value, description, icon: Icon, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    violet: "bg-violet-50 text-violet-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${tones[tone]}`}><Icon size={21} /></div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Inactive: "bg-rose-50 text-rose-700 ring-rose-600/20",
    "On Leave": "bg-amber-50 text-amber-700 ring-amber-600/20",
  };
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status] || styles.Inactive}`}>
      {status}
    </span>
  );
}

function getInitials(teacher) {
  return `${teacher.firstName?.[0] || ""}${teacher.lastName?.[0] || ""}`.toUpperCase();
}

function Panel({ title, subtitle, action, children }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-col justify-between gap-2 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-bold text-slate-900">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {action}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function TeacherModal({ mode, teacher, onClose, onSave }) {
  const [form, setForm] = useState(
    teacher ? { ...teacher, assignments: (teacher.assignments || []).map((a) => ({ ...a })) } :
      { ...emptyTeacher, assignments: [] }
  );
  const [assignmentDraft, setAssignmentDraft] = useState({
    subject: "", className: "", periodsPerWeek: 4, academicYear: "2026",
  });
  const isView = mode === "view";
  const inputClass = "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50";
  const labelClass = "text-xs font-semibold text-slate-600";

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const addAssignment = () => {
    if (!assignmentDraft.subject || !assignmentDraft.className) {
      window.alert("Select both a subject and a class.");
      return;
    }
    const duplicate = form.assignments.some(
      (a) => a.subject === assignmentDraft.subject && a.className === assignmentDraft.className
    );
    if (duplicate) {
      window.alert("This teacher already has this subject assigned to that class.");
      return;
    }
    update("assignments", [
      ...form.assignments,
      { ...assignmentDraft, id: `new-${Date.now()}-${Math.random()}`, periodsPerWeek: Number(assignmentDraft.periodsPerWeek), status: "Active" },
    ]);
    setAssignmentDraft({ subject: "", className: "", periodsPerWeek: 4, academicYear: "2026" });
  };

  const removeAssignment = (id) => update("assignments", form.assignments.filter((a) => a.id !== id));

  const submit = (event) => {
    event.preventDefault();
    if (!form.firstName.trim() || !form.lastName.trim() || !form.employeeNo.trim()) {
      window.alert("First name, last name and employee number are required.");
      return;
    }
    if (!form.specialization) {
      window.alert("Select the teacher's primary specialization.");
      return;
    }
    onSave(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-3 sm:p-5">
      <div className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 sm:px-6">
          <div>
            <h2 className="font-bold text-slate-900">{isView ? "Teacher Profile" : mode === "edit" ? "Edit Teacher" : "Register New Teacher"}</h2>
            <p className="mt-1 text-xs text-slate-500">Personal details, professional information and teaching allocations.</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={19} /></button>
        </div>

        {isView && (
          <div className="flex items-center gap-4 border-b border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 font-bold text-blue-700">{getInitials(teacher)}</div>
            <div className="min-w-0">
              <p className="font-bold text-slate-900">{teacher.firstName} {teacher.lastName}</p>
              <p className="text-xs text-slate-500">{teacher.employeeNo} · {teacher.specialization}</p>
              <div className="mt-1"><StatusBadge status={teacher.status} /></div>
            </div>
          </div>
        )}

        <form onSubmit={submit} className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <section>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900"><UserRound size={17} className="text-blue-600" /> Personal information</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <label className={labelClass}>First name *
                <input className={inputClass} value={form.firstName} disabled={isView} onChange={(e) => update("firstName", e.target.value)} required />
              </label>
              <label className={labelClass}>Last name *
                <input className={inputClass} value={form.lastName} disabled={isView} onChange={(e) => update("lastName", e.target.value)} required />
              </label>
              <label className={labelClass}>Employee number *
                <input className={inputClass} value={form.employeeNo} disabled={isView} onChange={(e) => update("employeeNo", e.target.value)} placeholder="TCH-009" required />
              </label>
              <label className={labelClass}>Gender
                <select className={inputClass} value={form.gender} disabled={isView} onChange={(e) => update("gender", e.target.value)}>
                  <option>Male</option><option>Female</option>
                </select>
              </label>
              <label className={labelClass}>Email
                <input type="email" className={inputClass} value={form.email || ""} disabled={isView} onChange={(e) => update("email", e.target.value)} placeholder="teacher@school.rw" />
              </label>
              <label className={labelClass}>Phone
                <input className={inputClass} value={form.phone || ""} disabled={isView} onChange={(e) => update("phone", e.target.value)} placeholder="+250 7XX XXX XXX" />
              </label>
            </div>
          </section>

          <section className="border-t border-slate-100 pt-5">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900"><GraduationCap size={18} className="text-blue-600" /> Professional information</h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <label className={labelClass}>Qualification
                <select className={inputClass} value={form.qualification} disabled={isView} onChange={(e) => update("qualification", e.target.value)}>
                  <option>Diploma</option><option>Bachelor's Degree</option><option>Master's Degree</option><option>PhD</option><option>Other</option>
                </select>
              </label>
              <label className={labelClass}>Primary specialization
                <select className={inputClass} value={form.specialization} disabled={isView} onChange={(e) => update("specialization", e.target.value)} required>
                  <option value="">Select subject</option>{subjects.map((s) => <option key={s}>{s}</option>)}
                </select>
              </label>
              <label className={labelClass}>Employment date
                <input type="date" className={inputClass} value={form.hireDate || ""} disabled={isView} onChange={(e) => update("hireDate", e.target.value)} />
              </label>
              <label className={labelClass}>Employment status
                <select className={inputClass} value={form.status} disabled={isView} onChange={(e) => update("status", e.target.value)}>
                  <option>Active</option><option>Inactive</option><option>On Leave</option>
                </select>
              </label>
            </div>
          </section>

          <section className="border-t border-slate-100 pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-slate-900"><BookOpen size={17} className="text-blue-600" /> Subject and class assignments</h3>
                <p className="mt-1 text-xs text-slate-500">A teacher can be assigned multiple subjects across different classes.</p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">{form.assignments.length} allocation(s)</span>
            </div>

            {!isView && (
              <div className="grid grid-cols-1 gap-2 rounded-xl border border-blue-100 bg-blue-50/50 p-3 sm:grid-cols-2 lg:grid-cols-5">
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm" value={assignmentDraft.subject} onChange={(e) => setAssignmentDraft((p) => ({ ...p, subject: e.target.value }))}>
                  <option value="">Select subject</option>{subjects.map((s) => <option key={s}>{s}</option>)}
                </select>
                <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm" value={assignmentDraft.className} onChange={(e) => setAssignmentDraft((p) => ({ ...p, className: e.target.value }))}>
                  <option value="">Select class</option>{classes.map((c) => <option key={c}>{c}</option>)}
                </select>
                <input type="number" min="1" max="20" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm" value={assignmentDraft.periodsPerWeek} onChange={(e) => setAssignmentDraft((p) => ({ ...p, periodsPerWeek: e.target.value }))} aria-label="Periods per week" />
                <input className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm" value={assignmentDraft.academicYear} onChange={(e) => setAssignmentDraft((p) => ({ ...p, academicYear: e.target.value }))} aria-label="Academic year" />
                <button type="button" onClick={addAssignment} className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700"><Plus size={15} /> Add</button>
              </div>
            )}

            <div className="mt-3 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-3 py-3">Subject</th><th className="px-3 py-3">Class</th><th className="px-3 py-3">Periods / week</th><th className="px-3 py-3">Year</th>{!isView && <th className="px-3 py-3 text-right">Action</th>}</tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {form.assignments.map((a) => (
                    <tr key={a.id}>
                      <td className="px-3 py-3 font-medium text-slate-700">{a.subject}</td>
                      <td className="px-3 py-3"><span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">{a.className}</span></td>
                      <td className="px-3 py-3 text-slate-600">{a.periodsPerWeek}</td>
                      <td className="px-3 py-3 text-slate-600">{a.academicYear}</td>
                      {!isView && <td className="px-3 py-3 text-right"><button type="button" onClick={() => removeAssignment(a.id)} className="rounded-md p-1.5 text-rose-500 hover:bg-rose-50"><Trash2 size={15} /></button></td>}
                    </tr>
                  ))}
                  {form.assignments.length === 0 && <tr><td colSpan={isView ? 4 : 5} className="px-3 py-8 text-center text-sm text-slate-400">No subject allocations yet.</td></tr>}
                </tbody>
              </table>
            </div>
          </section>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">{isView ? "Close" : "Cancel"}</button>
            {!isView && <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">{mode === "edit" ? "Save changes" : "Register teacher"}</button>}
          </div>
        </form>
      </div>
    </div>
  );
}

function AllocationModal({ teachers, initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || { ...emptyAssignment });
  const inputClass = "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";
  const submit = (event) => {
    event.preventDefault();
    if (!form.teacherId || !form.subject || !form.className) {
      window.alert("Select a teacher, subject and class.");
      return;
    }
    onSave({ ...form, periodsPerWeek: Number(form.periodsPerWeek) });
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 p-4">
      <form onSubmit={submit} className="w-full max-w-xl rounded-2xl bg-white p-5 shadow-2xl sm:p-6">
        <div className="mb-5 flex items-center justify-between">
          <div><h2 className="font-bold text-slate-900">{initial ? "Edit allocation" : "Allocate teacher"}</h2><p className="mt-1 text-xs text-slate-500">Assign a teacher to a subject and class.</p></div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><X size={18} /></button>
        </div>
        <div className="space-y-4">
          <label className="block text-xs font-semibold text-slate-600">Teacher *
            <select className={inputClass} value={form.teacherId} onChange={(e) => setForm((p) => ({ ...p, teacherId: e.target.value }))} required>
              <option value="">Select teacher</option>{teachers.filter((t) => t.status === "Active" || t.id === form.teacherId).map((t) => <option key={t.id} value={t.id}>{t.firstName} {t.lastName} — {t.employeeNo}</option>)}
            </select>
          </label>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-xs font-semibold text-slate-600">Subject *
              <select className={inputClass} value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} required>
                <option value="">Select subject</option>{subjects.map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="block text-xs font-semibold text-slate-600">Class *
              <select className={inputClass} value={form.className} onChange={(e) => setForm((p) => ({ ...p, className: e.target.value }))} required>
                <option value="">Select class</option>{classes.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <label className="block text-xs font-semibold text-slate-600">Periods per week
              <input type="number" min="1" max="20" className={inputClass} value={form.periodsPerWeek} onChange={(e) => setForm((p) => ({ ...p, periodsPerWeek: e.target.value }))} required />
            </label>
            <label className="block text-xs font-semibold text-slate-600">Academic year
              <input className={inputClass} value={form.academicYear} onChange={(e) => setForm((p) => ({ ...p, academicYear: e.target.value }))} required />
            </label>
            <label className="block text-xs font-semibold text-slate-600 sm:col-span-2">Allocation status
              <select className={inputClass} value={form.status} onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}><option>Active</option><option>Pending</option><option>Completed</option></select>
            </label>
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button>
          <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Save allocation</button>
        </div>
      </form>
    </div>
  );
}

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("directory");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [modal, setModal] = useState(null);
  const [allocationModal, setAllocationModal] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 7;

  const loadTeachers = useCallback(async () => {
    setLoading(true);
    try {
      const [staffRes, allocRes] = await Promise.all([
        schoolAPI.staff.list({ limit: 100, sort: "created_at", order: "DESC" }),
        schoolAPI.teacherAllocations.list({ limit: 1000 }),
      ]);
      const staffRows = Array.isArray(staffRes?.data) ? staffRes.data : [];
      const allocRows = Array.isArray(allocRes?.data) ? allocRes.data : [];
      const byStaff = new Map();
      for (const allocation of allocRows) {
        if (!byStaff.has(allocation.staff_id)) byStaff.set(allocation.staff_id, []);
        byStaff.get(allocation.staff_id).push(toUiAllocation(allocation));
      }
      setTeachers(
        staffRows.map((staff) => ({
          ...toUiStaff(staff),
          assignments: byStaff.get(staff.id) || [],
        }))
      );
    } catch (err) {
      window.alert(err?.message || "Failed to load teachers.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadTeachers, 0);
    return () => clearTimeout(timer);
  }, [loadTeachers]);

  const allAssignments = useMemo(
    () => teachers.flatMap((teacher) => (teacher.assignments || []).map((assignment) => ({
      ...assignment,
      teacherId: teacher.id,
      teacherName: `${teacher.firstName} ${teacher.lastName}`,
      employeeNo: teacher.employeeNo,
      teacherStatus: teacher.status,
    }))),
    [teachers]
  );

  const stats = useMemo(() => {
    const active = teachers.filter((t) => t.status === "Active");
    const activeAssignments = allAssignments.filter((a) => a.status === "Active");
    const totalPeriods = activeAssignments.reduce((sum, a) => sum + Number(a.periodsPerWeek || 0), 0);
    return {
      total: teachers.length,
      active: active.length,
      inactive: teachers.filter((t) => t.status === "Inactive").length,
      onLeave: teachers.filter((t) => t.status === "On Leave").length,
      assignments: activeAssignments.length,
      subjects: new Set(activeAssignments.map((a) => a.subject)).size,
      classes: new Set(activeAssignments.map((a) => a.className)).size,
      periods: totalPeriods,
    };
  }, [teachers, allAssignments]);

  const filteredTeachers = useMemo(() => teachers.filter((teacher) => {
    const q = search.toLowerCase();
    const assignments = teacher.assignments || [];
    const matchesSearch = [
      teacher.firstName, teacher.lastName, teacher.employeeNo, teacher.email,
      teacher.specialization, ...assignments.map((a) => a.subject), ...assignments.map((a) => a.className),
    ].some((value) => value?.toLowerCase().includes(q));
    const matchesStatus = statusFilter === "All" || teacher.status === statusFilter;
    const matchesGender = genderFilter === "All" || teacher.gender === genderFilter;
    const matchesSubject = subjectFilter === "All" || assignments.some((a) => a.subject === subjectFilter) || teacher.specialization === subjectFilter;
    const matchesClass = classFilter === "All" || assignments.some((a) => a.className === classFilter);
    return matchesSearch && matchesStatus && matchesGender && matchesSubject && matchesClass;
  }), [teachers, search, statusFilter, genderFilter, subjectFilter, classFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTeachers.length / pageSize));
  const pageTeachers = filteredTeachers.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const subjectChart = useMemo(() => subjects.map((subject) => ({
    subject,
    teachers: new Set(allAssignments.filter((a) => a.subject === subject && a.status === "Active").map((a) => a.teacherId)).size,
    allocations: allAssignments.filter((a) => a.subject === subject && a.status === "Active").length,
  })).filter((item) => item.allocations > 0), [allAssignments]);

  const workloadChart = useMemo(() => teachers
    .filter((t) => t.status === "Active")
    .map((t) => ({
      teacher: `${t.firstName} ${t.lastName.split(" ")[0]}`,
      periods: (t.assignments || []).filter((a) => a.status === "Active").reduce((sum, a) => sum + Number(a.periodsPerWeek || 0), 0),
      allocations: (t.assignments || []).filter((a) => a.status === "Active").length,
    })).sort((a, b) => b.periods - a.periods), [teachers]);

  const genderChart = useMemo(() => [
    { name: "Male", value: teachers.filter((t) => t.gender === "Male").length },
    { name: "Female", value: teachers.filter((t) => t.gender === "Female").length },
  ].filter((x) => x.value > 0), [teachers]);

  const classChart = useMemo(() => ["S1", "S2", "S3", "S4", "S5", "S6"].map((level) => ({
    level,
    allocations: allAssignments.filter((a) => classLevel(a.className) === level && a.status === "Active").length,
    periods: allAssignments.filter((a) => classLevel(a.className) === level && a.status === "Active").reduce((sum, a) => sum + Number(a.periodsPerWeek || 0), 0),
  })), [allAssignments]);

  const saveTeacher = async (form) => {
    try {
      if (modal.mode === "create") {
        await schoolAPI.staff.create(toApiStaff(form));
      } else {
        await schoolAPI.staff.update(modal.teacher.id, toApiStaff(form));
      }
      setModal(null);
      await loadTeachers();
    } catch (err) {
      window.alert(err?.message || "Failed to save teacher.");
    }
  };

  const deleteTeacher = async (teacher) => {
    const confirmed = window.confirm(
      `Remove ${teacher.firstName} ${teacher.lastName}? This also removes their allocations.`
    );
    if (!confirmed) return;

    try {
      await schoolAPI.staff.remove(teacher.id);
      await loadTeachers();
    } catch (err) {
      window.alert(err?.message || "Failed to remove teacher.");
    }
  };

  const saveAllocation = async (form) => {
    try {
      const payload = {
        staff_id: form.teacherId,
        subject: form.subject,
        class_name: form.className,
        periods_per_week: Number(form.periodsPerWeek) || 4,
        academic_year: form.academicYear || String(new Date().getFullYear()),
        status: form.status || "Active",
      };

      if (form.id && !String(form.id).startsWith("alloc-")) {
        await schoolAPI.teacherAllocations.update(form.id, payload);
      } else {
        await schoolAPI.teacherAllocations.create(payload);
      }

      setAllocationModal(null);
      await loadTeachers();
    } catch (err) {
      window.alert(err?.message || "Failed to save allocation.");
    }
  };

  const removeAllocation = async (assignment) => {
    if (!window.confirm(`Remove ${assignment.subject} allocation for ${assignment.className}?`)) return;

    try {
      await schoolAPI.teacherAllocations.remove(assignment.id);
      await loadTeachers();
    } catch (err) {
      window.alert(err?.message || "Failed to remove allocation.");
    }
  };

  const exportCSV = (rows = filteredTeachers) => {
    const headers = ["Employee No", "First Name", "Last Name", "Gender", "Email", "Phone", "Qualification", "Specialization", "Subjects", "Classes", "Allocations", "Periods Per Week", "Hire Date", "Status"];
    const data = rows.map((t) => {
      const assignments = t.assignments || [];
      return [
        t.employeeNo, t.firstName, t.lastName, t.gender, t.email, t.phone,
        t.qualification, t.specialization,
        [...new Set(assignments.map((a) => a.subject))].join("; "),
        [...new Set(assignments.map((a) => a.className))].join("; "),
        assignments.length,
        assignments.reduce((sum, a) => sum + Number(a.periodsPerWeek || 0), 0),
        t.hireDate, t.status,
      ];
    });
    const csv = [headers, ...data].map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sarms-teachers-and-allocations.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const exportAllocations = () => {
    const headers = ["Employee No", "Teacher", "Subject", "Class", "Periods Per Week", "Academic Year", "Status"];
    const rows = allAssignments.map((a) => [a.employeeNo, a.teacherName, a.subject, a.className, a.periodsPerWeek, a.academicYear, a.status]);
    const csv = [headers, ...rows].map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sarms-teacher-allocations.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch(""); setStatusFilter("All"); setGenderFilter("All");
    setSubjectFilter("All"); setClassFilter("All"); setCurrentPage(1);
  };

  const changeFilter = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const tabs = [
    { id: "directory", label: "Teacher Directory", icon: Users },
    { id: "allocations", label: "Teacher Allocations", icon: ClipboardList },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400"><span>Management</span><ChevronRight size={13} /><span className="text-blue-600">Teachers</span></div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Teachers Management</h1>
          <p className="mt-1 text-sm text-slate-500">Manage teaching staff, subject assignments, class allocations and workload.</p>
          {loading && <p className="mt-2 text-sm font-medium text-blue-600">Loading teachers…</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => exportCSV()} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50"><Download size={16} /> Export teachers</button>
          <button onClick={() => setAllocationModal({ ...emptyAssignment })} className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"><ClipboardList size={16} /> Allocate teacher</button>
          <button onClick={() => setModal({ mode: "create", teacher: null })} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"><Plus size={17} /> Add teacher</button>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total teachers" value={stats.total} description={`${stats.active} currently active`} icon={Users} tone="blue" />
        <StatCard title="Active allocations" value={stats.assignments} description={`${stats.classes} classes covered`} icon={ClipboardList} tone="green" />
        <StatCard title="Subjects covered" value={stats.subjects} description="Distinct assigned subjects" icon={BookOpen} tone="violet" />
        <StatCard title="Weekly teaching periods" value={stats.periods} description="Across active allocations" icon={Clock3} tone="amber" />
      </div>

      <div className="mb-6 rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-5">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-100 p-3 text-blue-700"><School size={24} /></div>
            <div><h2 className="font-bold text-slate-900">Teaching workforce overview</h2><p className="mt-1 text-sm text-slate-500">Track staff availability, curriculum coverage and allocation workload.</p></div>
          </div>
          <div className="grid grid-cols-3 gap-5">
            <div><p className="text-xs text-slate-400">Active staff</p><p className="mt-1 text-lg font-bold text-slate-800">{stats.active}</p></div>
            <div><p className="text-xs text-slate-400">On leave</p><p className="mt-1 text-lg font-bold text-slate-800">{stats.onLeave}</p></div>
            <div><p className="text-xs text-slate-400">Classes served</p><p className="mt-1 text-lg font-bold text-slate-800">{stats.classes}/12</p></div>
          </div>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2 border-b border-slate-200">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} onClick={() => setActiveTab(id)} className={`-mb-px flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${activeTab === id ? "border-blue-600 text-blue-700" : "border-transparent text-slate-500 hover:text-slate-800"}`}>
            <Icon size={16} />{label}
            {id === "allocations" && <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px]">{allAssignments.length}</span>}
          </button>
        ))}
      </div>

      {activeTab === "directory" && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
            <div><h2 className="font-bold text-slate-900">Teacher directory</h2><p className="mt-1 text-xs text-slate-400">{filteredTeachers.length} teacher(s) found · Search also checks assigned subjects and classes.</p></div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <div className="relative"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => changeFilter(setSearch, e.target.value)} placeholder="Search teachers, subjects..." className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64" /></div>
              <button onClick={() => setShowFilters((p) => !p)} className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${showFilters ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}><Filter size={16} /> Filters</button>
            </div>
          </div>

          {showFilters && <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-5">
            <label className="text-xs font-semibold text-slate-500">Employment status<select value={statusFilter} onChange={(e) => changeFilter(setStatusFilter, e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option>All</option><option>Active</option><option>Inactive</option><option>On Leave</option></select></label>
            <label className="text-xs font-semibold text-slate-500">Gender<select value={genderFilter} onChange={(e) => changeFilter(setGenderFilter, e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option>All</option><option>Male</option><option>Female</option></select></label>
            <label className="text-xs font-semibold text-slate-500">Subject<select value={subjectFilter} onChange={(e) => changeFilter(setSubjectFilter, e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="All">All subjects</option>{subjects.map((s) => <option key={s}>{s}</option>)}</select></label>
            <label className="text-xs font-semibold text-slate-500">Class<select value={classFilter} onChange={(e) => changeFilter(setClassFilter, e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="All">All classes</option>{classes.map((c) => <option key={c}>{c}</option>)}</select></label>
            <div className="flex items-end"><button onClick={clearFilters} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">Clear filters</button></div>
          </div>}

          <div className="overflow-x-auto">
            <table className="w-full min-w-[1120px] text-left">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500"><tr><th className="px-5 py-4">Teacher</th><th className="px-5 py-4">Employee no.</th><th className="px-5 py-4">Specialization</th><th className="px-5 py-4">Assigned subjects</th><th className="px-5 py-4">Classes</th><th className="px-5 py-4">Weekly periods</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {pageTeachers.map((teacher) => {
                  const assignments = teacher.assignments || [];
                  const teacherSubjects = [...new Set(assignments.map((a) => a.subject))];
                  const teacherClasses = [...new Set(assignments.map((a) => a.className))];
                  const periods = assignments.filter((a) => a.status === "Active").reduce((sum, a) => sum + Number(a.periodsPerWeek || 0), 0);
                  return <tr key={teacher.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4"><div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-700">{getInitials(teacher)}</div><div><p className="font-semibold text-slate-800">{teacher.firstName} {teacher.lastName}</p><p className="mt-0.5 text-xs text-slate-400">{teacher.email || "No email provided"}</p></div></div></td>
                    <td className="px-5 py-4"><span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{teacher.employeeNo}</span></td>
                    <td className="px-5 py-4 text-sm text-slate-700">{teacher.specialization}</td>
                    <td className="px-5 py-4"><div className="flex max-w-[210px] flex-wrap gap-1">{teacherSubjects.slice(0, 2).map((s) => <span key={s} className="rounded-md bg-violet-50 px-2 py-1 text-[11px] font-medium text-violet-700">{s}</span>)}{teacherSubjects.length > 2 && <span className="rounded-md bg-slate-100 px-2 py-1 text-[11px] text-slate-500">+{teacherSubjects.length - 2}</span>}{teacherSubjects.length === 0 && <span className="text-xs text-slate-400">Not assigned</span>}</div></td>
                    <td className="px-5 py-4"><div className="flex max-w-[150px] flex-wrap gap-1">{teacherClasses.slice(0, 3).map((c) => <span key={c} className="rounded-md bg-blue-50 px-2 py-1 text-[11px] font-medium text-blue-700">{c}</span>)}{teacherClasses.length > 3 && <span className="text-[11px] text-slate-400">+{teacherClasses.length - 3}</span>}</div></td>
                    <td className="px-5 py-4 text-sm font-semibold text-slate-700">{periods} <span className="text-xs font-normal text-slate-400">periods</span></td>
                    <td className="px-5 py-4"><StatusBadge status={teacher.status} /></td>
                    <td className="px-5 py-4"><div className="flex justify-end gap-1">
                      <button onClick={() => setModal({ mode: "view", teacher })} title="View profile" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"><Eye size={16} /></button>
                      <button onClick={() => setModal({ mode: "edit", teacher })} title="Edit teacher" className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-amber-600"><Pencil size={16} /></button>
                      <button onClick={() => setAllocationModal({ ...emptyAssignment, teacherId: String(teacher.id) })} title="Add allocation" className="rounded-lg p-2 text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"><Plus size={16} /></button>
                      <button onClick={() => deleteTeacher(teacher)} title="Remove teacher" className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"><Trash2 size={16} /></button>
                    </div></td>
                  </tr>;
                })}
                {pageTeachers.length === 0 && <tr><td colSpan="8" className="px-5 py-14 text-center"><Users size={25} className="mx-auto text-slate-300" /><p className="mt-2 font-semibold text-slate-700">No teachers found</p><p className="mt-1 text-sm text-slate-400">Change your search or filters.</p><button onClick={clearFilters} className="mt-3 text-sm font-semibold text-blue-600">Clear filters</button></td></tr>}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-500">Showing {filteredTeachers.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filteredTeachers.length)} of {filteredTeachers.length} teachers</p>
            <div className="flex items-center gap-2"><button disabled={currentPage === 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} className="rounded-lg border border-slate-200 p-2 text-slate-500 disabled:opacity-40"><ChevronLeft size={16} /></button><span className="px-2 text-sm text-slate-600">Page {currentPage} of {totalPages}</span><button disabled={currentPage >= totalPages} onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} className="rounded-lg border border-slate-200 p-2 text-slate-500 disabled:opacity-40"><ChevronRight size={16} /></button></div>
          </div>
        </div>
      )}

      {activeTab === "allocations" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard title="Total allocations" value={allAssignments.length} description="Subject-class teaching links" icon={Layers3} tone="blue" />
            <StatCard title="Active allocations" value={allAssignments.filter((a) => a.status === "Active").length} description="Currently assigned" icon={UserCheck} tone="green" />
            <StatCard title="Average periods / allocation" value={allAssignments.length ? (stats.periods / Math.max(1, allAssignments.filter((a) => a.status === "Active").length)).toFixed(1) : "0"} description="Across active assignments" icon={Clock3} tone="amber" />
          </div>
          <Panel title="Teacher subject allocation register" subtitle="Each row represents one teacher assigned to one subject in one class." action={<div className="flex gap-2"><button onClick={exportAllocations} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"><Download size={14} /> Export</button><button onClick={() => setAllocationModal({ ...emptyAssignment })} className="flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700"><Plus size={14} /> New allocation</button></div>}>
            <div className="mb-4 flex flex-col gap-2 sm:flex-row">
              <div className="relative flex-1"><Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search teacher, subject or class..." className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500" /></div>
              <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="All">All classes</option>{classes.map((c) => <option key={c}>{c}</option>)}</select>
              <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm"><option value="All">All subjects</option>{subjects.map((s) => <option key={s}>{s}</option>)}</select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500"><tr><th className="px-4 py-3">Teacher</th><th className="px-4 py-3">Subject</th><th className="px-4 py-3">Class</th><th className="px-4 py-3">Periods / week</th><th className="px-4 py-3">Academic year</th><th className="px-4 py-3">Status</th><th className="px-4 py-3 text-right">Actions</th></tr></thead>
                <tbody className="divide-y divide-slate-100">
                  {allAssignments.filter((a) => {
                    const q = search.toLowerCase();
                    return (classFilter === "All" || a.className === classFilter) && (subjectFilter === "All" || a.subject === subjectFilter) && [a.teacherName, a.employeeNo, a.subject, a.className].some((v) => v?.toLowerCase().includes(q));
                  }).map((a) => <tr key={`${a.teacherId}-${a.id}`} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3"><p className="text-sm font-semibold text-slate-800">{a.teacherName}</p><p className="text-xs text-slate-400">{a.employeeNo}</p></td>
                    <td className="px-4 py-3"><span className="rounded-md bg-violet-50 px-2 py-1 text-xs font-semibold text-violet-700">{a.subject}</span></td>
                    <td className="px-4 py-3"><span className="rounded-md bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-700">{a.className}</span></td>
                    <td className="px-4 py-3 text-sm text-slate-700">{a.periodsPerWeek}</td><td className="px-4 py-3 text-sm text-slate-600">{a.academicYear}</td><td className="px-4 py-3"><StatusBadge status={a.status === "Active" ? "Active" : "Inactive"} /></td>
                    <td className="px-4 py-3"><div className="flex justify-end gap-1"><button onClick={() => setAllocationModal({ ...a, teacherId: String(a.teacherId) })} className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600" title="Edit allocation"><Edit3 size={15} /></button><button onClick={() => removeAllocation(a)} className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600" title="Remove allocation"><Trash2 size={15} /></button></div></td>
                  </tr>)}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-slate-400">Allocation conflicts should also be checked against the timetable before saving to the production database.</p>
          </Panel>
        </div>
      )}

      {activeTab === "analytics" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard title="Male teachers" value={genderChart.find((x) => x.name === "Male")?.value || 0} description="Teaching workforce" icon={UserRound} tone="blue" />
            <StatCard title="Female teachers" value={genderChart.find((x) => x.name === "Female")?.value || 0} description="Teaching workforce" icon={GraduationCap} tone="violet" />
            <StatCard title="Average workload" value={stats.active ? (stats.periods / stats.active).toFixed(1) : "0"} description="Periods per active teacher" icon={Clock3} tone="amber" />
            <StatCard title="Unassigned teachers" value={teachers.filter((t) => t.status === "Active" && !(t.assignments || []).some((a) => a.status === "Active")).length} description="Active staff without allocations" icon={UserX} tone="rose" />
          </div>
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <Panel title="Teaching workload by teacher" subtitle="Active weekly teaching periods and number of allocations.">
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={workloadChart} margin={{ top: 10, right: 10, left: -18, bottom: 35 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="teacher" angle={-20} textAnchor="end" interval={0} height={55} tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="periods" name="Periods / week" fill="#2563eb" radius={[5, 5, 0, 0]} />
                    <Bar dataKey="allocations" name="Allocations" fill="#14b8a6" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Panel>
            <Panel title="Subject coverage" subtitle="Number of teachers and allocations assigned to each subject.">
              <div className="h-[320px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={subjectChart} layout="vertical" margin={{ top: 5, right: 15, left: 25, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                    <XAxis type="number" tick={{ fontSize: 11 }} />
                    <YAxis type="category" dataKey="subject" width={105} tick={{ fontSize: 10 }} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="teachers" name="Teachers" fill="#8b5cf6" radius={[0, 5, 5, 0]} />
                    <Bar dataKey="allocations" name="Class allocations" fill="#60a5fa" radius={[0, 5, 5, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Panel>
            <Panel title="Teacher gender distribution" subtitle="Current registered teaching staff.">
              <div className="flex h-[290px] items-center">
                <div className="h-full w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={genderChart} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={65} outerRadius={100} paddingAngle={4} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                        {genderChart.map((entry, index) => <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Panel>
            <Panel title="Allocations by class level" subtitle="Teaching allocations and periods across S1 to S6.">
              <div className="h-[290px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={classChart} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
                    <defs><linearGradient id="allocationFill" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#2563eb" stopOpacity={0.25} /><stop offset="95%" stopColor="#2563eb" stopOpacity={0.02} /></linearGradient></defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="level" tick={{ fontSize: 11 }} />
                    <YAxis tick={{ fontSize: 11 }} />
                    <Tooltip />
                    <Legend />
                    <Area type="monotone" dataKey="allocations" name="Allocations" stroke="#2563eb" fill="url(#allocationFill)" strokeWidth={2} />
                    <Area type="monotone" dataKey="periods" name="Weekly periods" stroke="#0d9488" fill="transparent" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Panel>
          </div>
          <Panel title="Workload review" subtitle="Use this overview to identify uneven allocations and staff who may need additional support.">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-lg border border-emerald-100 bg-emerald-50/60 p-4"><div className="flex items-center gap-2 text-emerald-700"><Check size={16} /><p className="text-sm font-semibold">Allocated teachers</p></div><p className="mt-2 text-2xl font-bold text-slate-900">{teachers.filter((t) => t.status === "Active" && (t.assignments || []).some((a) => a.status === "Active")).length}</p><p className="mt-1 text-xs text-slate-500">Active staff with at least one active allocation.</p></div>
              <div className="rounded-lg border border-amber-100 bg-amber-50/60 p-4"><div className="flex items-center gap-2 text-amber-700"><Clock3 size={16} /><p className="text-sm font-semibold">Highest weekly workload</p></div><p className="mt-2 text-2xl font-bold text-slate-900">{Math.max(0, ...workloadChart.map((x) => x.periods))} <span className="text-sm font-medium">periods</span></p><p className="mt-1 text-xs text-slate-500">{workloadChart[0]?.teacher || "No active teachers"} has the highest sample workload.</p></div>
              <div className="rounded-lg border border-rose-100 bg-rose-50/60 p-4"><div className="flex items-center gap-2 text-rose-700"><UserX size={16} /><p className="text-sm font-semibold">Needs allocation</p></div><p className="mt-2 text-2xl font-bold text-slate-900">{teachers.filter((t) => t.status === "Active" && !(t.assignments || []).some((a) => a.status === "Active")).length}</p><p className="mt-1 text-xs text-slate-500">Active teachers without an active subject-class allocation.</p></div>
            </div>
          </Panel>
        </div>
      )}

      {modal && <TeacherModal mode={modal.mode} teacher={modal.teacher} onClose={() => setModal(null)} onSave={saveTeacher} />}
      {allocationModal && <AllocationModal teachers={teachers} initial={allocationModal.id ? allocationModal : allocationModal.teacherId ? allocationModal : null} onClose={() => setAllocationModal(null)} onSave={saveAllocation} />}
    </div>
  );
}
