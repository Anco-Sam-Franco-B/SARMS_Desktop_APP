
import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import {
  CalendarDays,
  CalendarRange,
  GraduationCap,
  Users,
  ClipboardCheck,
  TrendingUp,
  Plus,
  Search,
  Filter,
  Download,
  Pencil,
  Eye,
  Trash2,
  X,
  Check,
  CheckCircle2,
  CalendarCheck,
  BarChart3,
} from "lucide-react";

// ----------------------------------------------------
// DEMONSTRATION DATA
// Replace with PostgreSQL API responses.
// ----------------------------------------------------

const initialAcademicYears = [
  {
    id: 1,
    name: "2026 Academic Year",
    year: "2026",
    startDate: "2026-01-12",
    endDate: "2026-11-27",
    status: "Active",
    currentTerm: "Term II",
    terms: 3,
  },
  {
    id: 2,
    name: "2025 Academic Year",
    year: "2025",
    startDate: "2025-01-13",
    endDate: "2025-11-28",
    status: "Completed",
    currentTerm: "Completed",
    terms: 3,
  },
  {
    id: 3,
    name: "2024 Academic Year",
    year: "2024",
    startDate: "2024-01-15",
    endDate: "2024-11-29",
    status: "Archived",
    currentTerm: "Archived",
    terms: 3,
  },
];

const initialTerms = [
  {
    id: 1,
    academicYearId: 1,
    name: "Term I",
    startDate: "2026-01-12",
    endDate: "2026-04-03",
    examStart: "2026-03-16",
    examEnd: "2026-03-27",
    status: "Completed",
    students: 1250,
    attendance: 94.5,
    average: 76.8,
  },
  {
    id: 2,
    academicYearId: 1,
    name: "Term II",
    startDate: "2026-04-20",
    endDate: "2026-08-07",
    examStart: "2026-07-20",
    examEnd: "2026-07-31",
    status: "Active",
    students: 1268,
    attendance: 95.2,
    average: 81.4,
  },
  {
    id: 3,
    academicYearId: 1,
    name: "Term III",
    startDate: "2026-09-01",
    endDate: "2026-11-27",
    examStart: "2026-11-09",
    examEnd: "2026-11-20",
    status: "Upcoming",
    students: 1268,
    attendance: 0,
    average: 0,
  },
  {
    id: 4,
    academicYearId: 2,
    name: "Term I",
    startDate: "2025-01-13",
    endDate: "2025-04-04",
    examStart: "2025-03-17",
    examEnd: "2025-03-28",
    status: "Completed",
    students: 1180,
    attendance: 92.1,
    average: 72.4,
  },
  {
    id: 5,
    academicYearId: 2,
    name: "Term II",
    startDate: "2025-04-21",
    endDate: "2025-08-08",
    examStart: "2025-07-21",
    examEnd: "2025-08-01",
    status: "Completed",
    students: 1200,
    attendance: 93.2,
    average: 75.6,
  },
  {
    id: 6,
    academicYearId: 2,
    name: "Term III",
    startDate: "2025-09-02",
    endDate: "2025-11-28",
    examStart: "2025-11-10",
    examEnd: "2025-11-21",
    status: "Completed",
    students: 1215,
    attendance: 94.1,
    average: 78.2,
  },
];

const termPerformance = [
  { term: "2025 T1", average: 72.4, passRate: 82, attendance: 92.1 },
  { term: "2025 T2", average: 75.6, passRate: 85, attendance: 93.2 },
  { term: "2025 T3", average: 78.2, passRate: 88, attendance: 94.1 },
  { term: "2026 T1", average: 76.8, passRate: 87, attendance: 94.5 },
  { term: "2026 T2", average: 81.4, passRate: 92, attendance: 95.2 },
];

const enrollmentTrend = [
  { month: "Jan", students: 1180 },
  { month: "Feb", students: 1190 },
  { month: "Mar", students: 1195 },
  { month: "Apr", students: 1210 },
  { month: "May", students: 1220 },
  { month: "Jun", students: 1235 },
  { month: "Jul", students: 1240 },
  { month: "Aug", students: 1248 },
  { month: "Sep", students: 1255 },
  { month: "Oct", students: 1260 },
  { month: "Nov", students: 1268 },
];

const assessmentCompletion = [
  { name: "Completed", value: 78, color: "#10b981" },
  { name: "Pending", value: 15, color: "#f59e0b" },
  { name: "Not Started", value: 7, color: "#cbd5e1" },
];

const gradeDistribution = [
  { grade: "A", students: 210 },
  { grade: "B", students: 340 },
  { grade: "C", students: 390 },
  { grade: "D", students: 190 },
  { grade: "F", students: 120 },
];

const initialEvents = [
  {
    id: 1,
    title: "Term II Examinations",
    date: "2026-07-20",
    category: "Examination",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Term II Closing",
    date: "2026-08-07",
    category: "Academic",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Term III Opening",
    date: "2026-09-01",
    category: "Academic",
    status: "Upcoming",
  },
  {
    id: 4,
    title: "Term III Examinations",
    date: "2026-11-09",
    category: "Examination",
    status: "Upcoming",
  },
];

// ----------------------------------------------------
// HELPERS
// ----------------------------------------------------

const emptyYear = {
  name: "",
  year: "",
  startDate: "",
  endDate: "",
  status: "Draft",
};

const emptyTerm = {
  academicYearId: 1,
  name: "Term I",
  startDate: "",
  endDate: "",
  examStart: "",
  examEnd: "",
  status: "Upcoming",
};

const formatDate = (date) => {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Completed: "bg-blue-50 text-blue-700 border-blue-200",
  Upcoming: "bg-amber-50 text-amber-700 border-amber-200",
  Archived: "bg-slate-100 text-slate-600 border-slate-200",
  Draft: "bg-violet-50 text-violet-700 border-violet-200",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${
        statusStyles[status] || statusStyles.Draft
      }`}
    >
      {status}
    </span>
  );
}

// ----------------------------------------------------
// REUSABLE COMPONENTS
// ----------------------------------------------------

function StatCard({
  title,
  value,
  change,
  description,
  icon: Icon,
  color = "blue",
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {change && (
          <span className="flex items-center gap-1 text-xs font-bold text-emerald-600">
            <TrendingUp size={14} />
            {change}
          </span>
        )}
        <span className="text-xs text-slate-500">{description}</span>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      {children}
    </div>
  );
}

function Input({ ...props }) {
  return (
    <input
      {...props}
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${props.className || ""}`}
    />
  );
}

function Select({ children, ...props }) {
  return (
    <select
      {...props}
      className={`w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${props.className || ""}`}
    >
      {children}
    </select>
  );
}

// ----------------------------------------------------
// MAIN PAGE
// ----------------------------------------------------

export default function AcademicsTerms() {
  const [academicYears, setAcademicYears] = useState(initialAcademicYears);
  const [terms, setTerms] = useState(initialTerms);
  const [events] = useState(initialEvents);

  const [selectedYear, setSelectedYear] = useState("1");
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(emptyYear);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState("");

  const currentYear = academicYears.find(
    (year) => String(year.id) === String(selectedYear)
  );

  const currentTerms = useMemo(
    () =>
      terms.filter(
        (term) => String(term.academicYearId) === String(selectedYear)
      ),
    [terms, selectedYear]
  );

  const filteredTerms = currentTerms.filter((term) => {
    const matchesSearch = term.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || term.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const activeTerm = currentTerms.find((term) => term.status === "Active");

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // --------------------------------------------------
  // YEAR MANAGEMENT
  // --------------------------------------------------

  const openYearModal = (mode, year = null) => {
    setEditingId(year?.id || null);

    if (year) {
      setForm({
        name: year.name,
        year: year.year,
        startDate: year.startDate,
        endDate: year.endDate,
        status: year.status,
      });
    } else {
      setForm(emptyYear);
    }

    setModal({ type: "year", mode });
  };

  const saveYear = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.year || !form.startDate || !form.endDate) {
      notify("Please complete all required fields.");
      return;
    }

    if (form.endDate <= form.startDate) {
      notify("Academic year end date must be after its start date.");
      return;
    }

    const duplicate = academicYears.some(
      (year) =>
        year.year === form.year && year.id !== editingId
    );

    if (duplicate) {
      notify("An academic year with this year already exists.");
      return;
    }

    if (editingId) {
      setAcademicYears((previous) =>
        previous.map((year) =>
          year.id === editingId
            ? { ...year, ...form }
            : year
        )
      );

      notify("Academic year updated.");
    } else {
      const newYear = {
        ...form,
        id: Date.now(),
        currentTerm: "Not Started",
        terms: 0,
      };

      setAcademicYears((previous) => [newYear, ...previous]);
      setSelectedYear(String(newYear.id));
      notify("Academic year created.");
    }

    setModal(null);
  };

  const activateYear = (yearId) => {
    const target = academicYears.find((year) => year.id === yearId);

    if (!target) return;

    if (!window.confirm(`Activate ${target.name}?`)) return;

    setAcademicYears((previous) =>
      previous.map((year) => ({
        ...year,
        status: year.id === yearId ? "Active" : year.status === "Active" ? "Completed" : year.status,
      }))
    );

    setSelectedYear(String(yearId));
    notify(`${target.name} activated.`);
  };

  // --------------------------------------------------
  // TERM MANAGEMENT
  // --------------------------------------------------

  const openTermModal = (mode, term = null) => {
    setEditingId(term?.id || null);

    if (term) {
      setForm({
        academicYearId: term.academicYearId,
        name: term.name,
        startDate: term.startDate,
        endDate: term.endDate,
        examStart: term.examStart,
        examEnd: term.examEnd,
        status: term.status,
      });
    } else {
      setForm({
        ...emptyTerm,
        academicYearId: Number(selectedYear),
      });
    }

    setModal({ type: "term", mode });
  };

  const saveTerm = (event) => {
    event.preventDefault();

    if (
      !form.name ||
      !form.startDate ||
      !form.endDate ||
      !form.examStart ||
      !form.examEnd
    ) {
      notify("Please complete all term and examination dates.");
      return;
    }

    if (
      form.endDate <= form.startDate ||
      form.examEnd < form.examStart ||
      form.examStart < form.startDate ||
      form.examEnd > form.endDate
    ) {
      notify("Check your term and examination date ranges.");
      return;
    }

    const year = academicYears.find(
      (item) => item.id === Number(form.academicYearId)
    );

    if (
      !year ||
      form.startDate < year.startDate ||
      form.endDate > year.endDate
    ) {
      notify("The term must be within the academic year dates.");
      return;
    }

    const sameYearTerms = terms.filter(
      (term) =>
        term.academicYearId === Number(form.academicYearId) &&
        term.id !== editingId
    );

    const overlap = sameYearTerms.some(
      (term) =>
        form.startDate <= term.endDate &&
        form.endDate >= term.startDate
    );

    if (overlap) {
      notify("This term overlaps with another term.");
      return;
    }

    if (editingId) {
      setTerms((previous) =>
        previous.map((term) =>
          term.id === editingId
            ? { ...term, ...form, academicYearId: Number(form.academicYearId) }
            : term
        )
      );
      notify("Term updated successfully.");
    } else {
      const newTerm = {
        ...form,
        id: Date.now(),
        academicYearId: Number(form.academicYearId),
        students: 0,
        attendance: 0,
        average: 0,
      };

      setTerms((previous) => [...previous, newTerm]);

      setAcademicYears((previous) =>
        previous.map((year) =>
          year.id === newTerm.academicYearId
            ? { ...year, terms: year.terms + 1 }
            : year
        )
      );

      notify("Term created successfully.");
    }

    setModal(null);
  };

  const activateTerm = (termId) => {
    const target = terms.find((term) => term.id === termId);

    if (!target) return;

    if (!window.confirm(`Set ${target.name} as the active term?`)) return;

    setTerms((previous) =>
      previous.map((term) => {
        if (term.academicYearId !== target.academicYearId) return term;

        if (term.id === termId) return { ...term, status: "Active" };

        if (term.status === "Active") return { ...term, status: "Completed" };

        return term;
      })
    );

    setAcademicYears((previous) =>
      previous.map((year) =>
        year.id === target.academicYearId
          ? { ...year, currentTerm: target.name }
          : year
      )
    );

    notify(`${target.name} is now the active term.`);
  };

  const deleteTerm = (term) => {
    if (term.status === "Active") {
      notify("The active term cannot be deleted.");
      return;
    }

    if (!window.confirm(`Delete ${term.name}?`)) return;

    setTerms((previous) =>
      previous.filter((item) => item.id !== term.id)
    );

    setAcademicYears((previous) =>
      previous.map((year) =>
        year.id === term.academicYearId
          ? { ...year, terms: Math.max(0, year.terms - 1) }
          : year
      )
    );

    notify("Term deleted from demonstration data.");
  };

  // --------------------------------------------------
  // EXPORT
  // --------------------------------------------------

  const exportTerms = () => {
    const headers = [
      "Academic Year",
      "Term",
      "Start Date",
      "End Date",
      "Exam Start",
      "Exam End",
      "Status",
      "Students",
      "Attendance",
      "Average",
    ];

    const rows = filteredTerms.map((term) => [
      currentYear?.year,
      term.name,
      term.startDate,
      term.endDate,
      term.examStart,
      term.examEnd,
      term.status,
      term.students,
      term.attendance,
      term.average,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `sarms-academic-terms-${currentYear?.year || "report"}.csv`;
    link.click();

    URL.revokeObjectURL(url);
    notify("Academic terms exported.");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "years", label: "Academic Years", icon: CalendarRange },
    { id: "terms", label: "Terms Management", icon: CalendarDays },
    { id: "calendar", label: "Academic Calendar", icon: CalendarCheck },
  ];

  // --------------------------------------------------
  // RENDER
  // --------------------------------------------------

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <GraduationCap size={17} className="text-blue-600" />
              <span>Academics</span>
              <span>/</span>
              <span className="font-semibold text-blue-600">
                Academics & Terms
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Academics & Terms
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage academic years, school terms, examination periods and
              academic performance.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportTerms}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download size={17} />
              Export
            </button>

            <button
              onClick={() => openTermModal("create")}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <Plus size={17} />
              Add Term
            </button>
          </div>
        </div>

        {/* ACTIVE ACADEMIC YEAR */}
        <div className="rounded-xl border border-blue-100 bg-white p-5 shadow-sm">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <CalendarRange size={25} />
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Selected Academic Year
                </p>

                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-slate-900">
                    {currentYear?.name || "Select academic year"}
                  </h2>

                  {currentYear && (
                    <StatusBadge status={currentYear.status} />
                  )}
                </div>

                <p className="mt-1 text-xs text-slate-500">
                  {formatDate(currentYear?.startDate)} —{" "}
                  {formatDate(currentYear?.endDate)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-lg bg-slate-50 px-4 py-3">
                <p className="text-xs text-slate-500">Current Term</p>
                <p className="mt-1 font-bold text-slate-900">
                  {currentYear?.currentTerm || "—"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 px-4 py-3">
                <p className="text-xs text-slate-500">Total Terms</p>
                <p className="mt-1 font-bold text-slate-900">
                  {currentTerms.length}
                </p>
              </div>

              <div className="col-span-2 rounded-lg bg-slate-50 px-4 py-3 sm:col-span-1">
                <p className="text-xs text-slate-500">School Calendar</p>
                <p className="mt-1 font-bold text-slate-900">
                  {currentYear?.status === "Active" ? "In Progress" : "Managed"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <Filter size={17} className="text-slate-500" />
            Academic Year Filter
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <Select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="min-w-[200px]"
            >
              {academicYears.map((year) => (
                <option key={year.id} value={year.id}>
                  {year.name}
                </option>
              ))}
            </Select>

            <button
              onClick={() => {
                setSearch("");
                setStatusFilter("All");
              }}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* NAVIGATION TABS */}
        <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                <Icon size={17} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* ==========================================
            OVERVIEW
        ========================================== */}
        {activeTab === "overview" && (
          <div className="space-y-6">

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Academic Years"
                value={academicYears.length}
                description="Registered academic years"
                icon={CalendarRange}
                color="blue"
              />

              <StatCard
                title="Academic Terms"
                value={currentTerms.length}
                description="Terms in selected year"
                icon={CalendarDays}
                color="violet"
              />

              <StatCard
                title="Enrolled Students"
                value="1,268"
                change="+4.8%"
                description="Sample enrollment"
                icon={Users}
                color="emerald"
              />

              <StatCard
                title="Academic Average"
                value={`${activeTerm?.average || 0}%`}
                change="+5.2%"
                description="Active term sample"
                icon={GraduationCap}
                color="amber"
              />
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <ChartCard
                  title="Academic Performance by Term"
                  subtitle="Compare average marks, pass rate and attendance"
                >
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={termPerformance}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          vertical={false}
                          stroke="#e2e8f0"
                        />
                        <XAxis
                          dataKey="term"
                          tick={{ fontSize: 11, fill: "#64748b" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[0, 100]}
                          tick={{ fontSize: 11, fill: "#64748b" }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="average"
                          name="Average Marks"
                          stroke="#2563eb"
                          strokeWidth={3}
                          dot={{ r: 4 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="passRate"
                          name="Pass Rate"
                          stroke="#8b5cf6"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                        />
                        <Line
                          type="monotone"
                          dataKey="attendance"
                          name="Attendance"
                          stroke="#0d9488"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
              </div>

              <ChartCard
                title="Assessment Completion"
                subtitle="Sample assessment progress"
              >
                <div className="h-[235px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={assessmentCompletion}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={65}
                        outerRadius={90}
                        paddingAngle={3}
                      >
                        {assessmentCompletion.map((item) => (
                          <Cell
                            key={item.name}
                            fill={item.color}
                            stroke="none"
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  {assessmentCompletion.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="flex items-center gap-2 text-slate-600">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ background: item.color }}
                        />
                        {item.name}
                      </span>
                      <span className="font-bold text-slate-800">
                        {item.value}%
                      </span>
                    </div>
                  ))}
                </div>
              </ChartCard>
            </div>

            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <ChartCard
                title="Student Enrollment Trend"
                subtitle="Sample student enrollment throughout the year"
              >
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={enrollmentTrend}>
                      <defs>
                        <linearGradient
                          id="enrollmentFill"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#2563eb"
                            stopOpacity={0.2}
                          />
                          <stop
                            offset="95%"
                            stopColor="#2563eb"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fontSize: 11, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="students"
                        name="Students"
                        stroke="#2563eb"
                        fill="url(#enrollmentFill)"
                        strokeWidth={3}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Grade Distribution"
                subtitle="Sample grade distribution for the selected reporting period"
              >
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={gradeDistribution}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <XAxis
                        dataKey="grade"
                        tick={{ fontSize: 12, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        tick={{ fontSize: 11, fill: "#64748b" }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Bar
                        dataKey="students"
                        name="Students"
                        fill="#2563eb"
                        radius={[6, 6, 0, 0]}
                        barSize={40}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>
            </div>

            {/* TERM SUMMARY */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h3 className="font-bold text-slate-900">
                  Academic Term Summary
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Performance and academic calendar status for this year.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Term</th>
                      <th className="px-5 py-4">Period</th>
                      <th className="px-5 py-4">Students</th>
                      <th className="px-5 py-4">Average</th>
                      <th className="px-5 py-4">Attendance</th>
                      <th className="px-5 py-4">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {currentTerms.map((term) => (
                      <tr key={term.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-semibold text-slate-800">
                          {term.name}
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-500">
                          {formatDate(term.startDate)} –{" "}
                          {formatDate(term.endDate)}
                        </td>
                        <td className="px-5 py-4 text-slate-700">
                          {term.students.toLocaleString()}
                        </td>
                        <td className="px-5 py-4 font-semibold text-slate-700">
                          {term.average ? `${term.average}%` : "—"}
                        </td>
                        <td className="px-5 py-4 text-slate-700">
                          {term.attendance
                            ? `${term.attendance}%`
                            : "—"}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={term.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ACADEMIC YEARS
        ========================================== */}
        {activeTab === "years" && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900">
                  Academic Year Management
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Create and manage school academic years.
                </p>
              </div>

              <button
                onClick={() => openYearModal("create")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={17} />
                Create Academic Year
              </button>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {academicYears.map((year) => {
                const yearTerms = terms.filter(
                  (term) => term.academicYearId === year.id
                );

                return (
                  <div
                    key={year.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                  >
                    <div className="flex items-start justify-between">
                      <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                        <CalendarRange size={22} />
                      </div>

                      <StatusBadge status={year.status} />
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-slate-900">
                      {year.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {formatDate(year.startDate)} — {formatDate(year.endDate)}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-3">
                      <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs text-slate-500">Terms</p>
                        <p className="mt-1 text-lg font-bold text-slate-900">
                          {yearTerms.length}
                        </p>
                      </div>

                      <div className="rounded-lg bg-slate-50 p-3">
                        <p className="text-xs text-slate-500">Current Term</p>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          {year.currentTerm}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                      <button
                        onClick={() => {
                          setSelectedYear(String(year.id));
                          setActiveTab("overview");
                        }}
                        className="flex flex-1 items-center justify-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Eye size={15} />
                        View
                      </button>

                      <button
                        onClick={() => openYearModal("edit", year)}
                        className="flex items-center justify-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                      >
                        <Pencil size={15} />
                        Edit
                      </button>

                      {year.status !== "Active" && (
                        <button
                          onClick={() => activateYear(year.id)}
                          className="flex items-center justify-center gap-1 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                        >
                          <Check size={15} />
                          Activate
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ==========================================
            TERMS MANAGEMENT
        ========================================== */}
        {activeTab === "terms" && (
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-bold text-slate-900">
                  Term Management
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Configure term dates and examination periods.
                </p>
              </div>

              <button
                onClick={() => openTermModal("create")}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Plus size={17} />
                Add New Term
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search term..."
                  className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <Select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Upcoming">Upcoming</option>
                <option value="Completed">Completed</option>
              </Select>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Term</th>
                      <th className="px-5 py-4">Academic Period</th>
                      <th className="px-5 py-4">Exam Period</th>
                      <th className="px-5 py-4">Students</th>
                      <th className="px-5 py-4">Average</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredTerms.map((term) => (
                      <tr key={term.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4">
                          <p className="font-semibold text-slate-800">
                            {term.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {currentYear?.year}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-600">
                          {formatDate(term.startDate)}
                          <br />
                          <span className="text-slate-400">to</span>{" "}
                          {formatDate(term.endDate)}
                        </td>

                        <td className="px-5 py-4 text-xs text-slate-600">
                          {formatDate(term.examStart)}
                          <br />
                          <span className="text-slate-400">to</span>{" "}
                          {formatDate(term.examEnd)}
                        </td>

                        <td className="px-5 py-4 text-slate-700">
                          {term.students.toLocaleString()}
                        </td>

                        <td className="px-5 py-4 font-semibold text-slate-700">
                          {term.average ? `${term.average}%` : "—"}
                        </td>

                        <td className="px-5 py-4">
                          <StatusBadge status={term.status} />
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-1">
                            {term.status !== "Active" &&
                              term.status !== "Completed" && (
                                <button
                                  onClick={() => activateTerm(term.id)}
                                  title="Activate term"
                                  className="rounded-lg p-2 text-emerald-600 hover:bg-emerald-50"
                                >
                                  <CheckCircle2 size={17} />
                                </button>
                              )}

                            <button
                              onClick={() => openTermModal("edit", term)}
                              title="Edit term"
                              className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              onClick={() => deleteTerm(term)}
                              title="Delete term"
                              className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredTerms.length === 0 && (
                      <tr>
                        <td colSpan="7" className="py-12 text-center">
                          <CalendarDays
                            size={30}
                            className="mx-auto mb-2 text-slate-300"
                          />
                          <p className="font-semibold text-slate-700">
                            No terms found
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Try another filter or create a term.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
                Showing {filteredTerms.length} terms for{" "}
                {currentYear?.name}
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            ACADEMIC CALENDAR
        ========================================== */}
        {activeTab === "calendar" && (
          <div className="space-y-5">
            <div>
              <h2 className="font-bold text-slate-900">
                Academic Calendar
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Important dates, examination periods and school activities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              <div className="space-y-3 lg:col-span-2">
                {currentTerms.map((term) => (
                  <div
                    key={term.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-blue-50 p-3 text-blue-600">
                          <CalendarDays size={21} />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">
                            {term.name}
                          </h3>
                          <p className="mt-1 text-xs text-slate-500">
                            {formatDate(term.startDate)} —{" "}
                            {formatDate(term.endDate)}
                          </p>
                        </div>
                      </div>

                      <StatusBadge status={term.status} />
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <ClipboardCheck
                          size={16}
                          className="text-violet-500"
                        />
                        Examination: {formatDate(term.examStart)} —{" "}
                        {formatDate(term.examEnd)}
                      </div>

                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <Users size={16} className="text-blue-500" />
                        {term.students.toLocaleString()} enrolled students
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div className="mb-5 flex items-center gap-2">
                  <CalendarCheck size={19} className="text-blue-600" />
                  <h3 className="font-bold text-slate-900">
                    Upcoming Events
                  </h3>
                </div>

                <div className="space-y-4">
                  {events.map((event) => (
                    <div
                      key={event.id}
                      className="flex gap-3 border-b border-slate-100 pb-4 last:border-0 last:pb-0"
                    >
                      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                        <span className="text-sm font-bold">
                          {new Date(`${event.date}T00:00:00`).getDate()}
                        </span>
                        <span className="text-[9px] font-semibold uppercase">
                          {new Date(`${event.date}T00:00:00`).toLocaleDateString(
                            "en",
                            { month: "short" }
                          )}
                        </span>
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800">
                          {event.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {event.category}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==========================================
          MODALS
      ========================================== */}

      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  {modal.mode === "create" ? "Create" : "Edit"}{" "}
                  {modal.type === "year" ? "Academic Year" : "Academic Term"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Configure academic calendar information.
                </p>
              </div>

              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            {modal.type === "year" ? (
              <form onSubmit={saveYear} className="space-y-4 p-5">
                <Field label="Academic Year Name">
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="e.g. 2027 Academic Year"
                  />
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Year">
                    <Input
                      required
                      type="number"
                      min="2000"
                      max="2100"
                      value={form.year}
                      onChange={(e) => updateField("year", e.target.value)}
                      placeholder="2027"
                    />
                  </Field>

                  <Field label="Status">
                    <Select
                      value={form.status}
                      onChange={(e) => updateField("status", e.target.value)}
                    >
                      <option value="Draft">Draft</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                      <option value="Archived">Archived</option>
                    </Select>
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Start Date">
                    <Input
                      required
                      type="date"
                      value={form.startDate}
                      onChange={(e) => updateField("startDate", e.target.value)}
                    />
                  </Field>

                  <Field label="End Date">
                    <Input
                      required
                      type="date"
                      value={form.endDate}
                      onChange={(e) => updateField("endDate", e.target.value)}
                    />
                  </Field>
                </div>

                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Save Academic Year
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={saveTerm} className="space-y-4 p-5">
                <Field label="Academic Year">
                  <Select
                    required
                    value={form.academicYearId}
                    onChange={(e) =>
                      updateField("academicYearId", Number(e.target.value))
                    }
                  >
                    {academicYears.map((year) => (
                      <option key={year.id} value={year.id}>
                        {year.name}
                      </option>
                    ))}
                  </Select>
                </Field>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Term">
                    <Select
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                    >
                      <option value="Term I">Term I</option>
                      <option value="Term II">Term II</option>
                      <option value="Term III">Term III</option>
                    </Select>
                  </Field>

                  <Field label="Status">
                    <Select
                      value={form.status}
                      onChange={(e) => updateField("status", e.target.value)}
                    >
                      <option value="Upcoming">Upcoming</option>
                      <option value="Active">Active</option>
                      <option value="Completed">Completed</option>
                    </Select>
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field label="Term Start Date">
                    <Input
                      required
                      type="date"
                      value={form.startDate}
                      onChange={(e) => updateField("startDate", e.target.value)}
                    />
                  </Field>

                  <Field label="Term End Date">
                    <Input
                      required
                      type="date"
                      value={form.endDate}
                      onChange={(e) => updateField("endDate", e.target.value)}
                    />
                  </Field>

                  <Field label="Examination Start">
                    <Input
                      required
                      type="date"
                      value={form.examStart}
                      onChange={(e) => updateField("examStart", e.target.value)}
                    />
                  </Field>

                  <Field label="Examination End">
                    <Input
                      required
                      type="date"
                      value={form.examEnd}
                      onChange={(e) => updateField("examEnd", e.target.value)}
                    />
                  </Field>
                </div>

                <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Save Term
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
          <CheckCircle2 size={19} className="text-emerald-600" />
          <p className="text-sm font-medium text-slate-700">{toast}</p>
        </div>
      )}
    </div>
  );
}
