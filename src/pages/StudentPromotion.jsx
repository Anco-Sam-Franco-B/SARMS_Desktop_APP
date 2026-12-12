
import { useMemo, useState } from "react";
import {
  Users,
  GraduationCap,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Search,
  Download,
  ArrowRight,
  Check,
  X,
  RefreshCw,
  Filter,
  History,
  School,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Demonstration records. Replace with API data in production.
const initialStudents = [
  { id: 1, admissionNo: "SARMS-001", name: "Eric Mugisha", className: "S1", nextClass: "S2", average: 78, attendance: 96, status: "Eligible" },
  { id: 2, admissionNo: "SARMS-002", name: "Aline Uwase", className: "S1", nextClass: "S2", average: 84, attendance: 92, status: "Eligible" },
  { id: 3, admissionNo: "SARMS-003", name: "David Niyonzima", className: "S1", nextClass: "S2", average: 42, attendance: 75, status: "Not Eligible" },
  { id: 4, admissionNo: "SARMS-004", name: "Grace Ingabire", className: "S2", nextClass: "S3", average: 67, attendance: 89, status: "Eligible" },
  { id: 5, admissionNo: "SARMS-005", name: "Patrick Habimana", className: "S2", nextClass: "S3", average: 48, attendance: 91, status: "Review Required" },
  { id: 6, admissionNo: "SARMS-006", name: "Diane Mukamana", className: "S3", nextClass: "S4", average: 91, attendance: 98, status: "Eligible" },
  { id: 7, admissionNo: "SARMS-007", name: "Samuel Kamanzi", className: "S3", nextClass: "S4", average: 55, attendance: 82, status: "Eligible" },
  { id: 8, admissionNo: "SARMS-008", name: "Claudine Umutoni", className: "S4", nextClass: "S5", average: 39, attendance: 68, status: "Not Eligible" },
  { id: 9, admissionNo: "SARMS-009", name: "Peter Nkurunziza", className: "S4", nextClass: "S5", average: 72, attendance: 94, status: "Eligible" },
  { id: 10, admissionNo: "SARMS-010", name: "Olivia Mutesi", className: "S5", nextClass: "S6", average: 81, attendance: 95, status: "Eligible" },
  { id: 11, admissionNo: "SARMS-011", name: "James Rukundo", className: "S5", nextClass: "S6", average: 46, attendance: 79, status: "Review Required" },
  { id: 12, admissionNo: "SARMS-012", name: "Beatrice Akimana", className: "S6", nextClass: "Graduated", average: 88, attendance: 97, status: "Eligible" },
];

const trendData = [
  { year: "2021", promoted: 82, repeated: 12, pending: 6 },
  { year: "2022", promoted: 85, repeated: 10, pending: 5 },
  { year: "2023", promoted: 88, repeated: 8, pending: 4 },
  { year: "2024", promoted: 86, repeated: 9, pending: 5 },
  { year: "2025", promoted: 91, repeated: 6, pending: 3 },
];

const classAnalytics = [
  { className: "S1", eligible: 180, promoted: 165, repeated: 15 },
  { className: "S2", eligible: 195, promoted: 178, repeated: 17 },
  { className: "S3", eligible: 190, promoted: 172, repeated: 18 },
  { className: "S4", eligible: 210, promoted: 190, repeated: 20 },
  { className: "S5", eligible: 155, promoted: 143, repeated: 12 },
  { className: "S6", eligible: 140, promoted: 132, repeated: 8 },
];

const outcomeData = [
  { name: "Promoted", value: 780, color: "#16a34a" },
  { name: "Repeating", value: 90, color: "#f59e0b" },
  { name: "Pending", value: 55, color: "#3b82f6" },
  { name: "Not eligible", value: 35, color: "#ef4444" },
];

const statusStyles = {
  Eligible: "bg-green-50 text-green-700 border-green-200",
  "Not Eligible": "bg-red-50 text-red-700 border-red-200",
  "Review Required": "bg-amber-50 text-amber-700 border-amber-200",
  Promoted: "bg-blue-50 text-blue-700 border-blue-200",
  Repeating: "bg-orange-50 text-orange-700 border-orange-200",
};

function StatCard({ title, value, detail, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>
      {children}
    </section>
  );
}

function StatusBadge({ status }) {
  return (
    <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
      statusStyles[status] || "border-slate-200 bg-slate-50 text-slate-600"
    }`}>
      {status}
    </span>
  );
}

export default function StudentPromotion() {
  const [students, setStudents] = useState(initialStudents);
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [activeTab, setActiveTab] = useState("Promotion Management");
  const [academicYear, setAcademicYear] = useState("2026");
  const [minimumAverage, setMinimumAverage] = useState(50);
  const [minimumAttendance, setMinimumAttendance] = useState(75);
  const [showCriteria, setShowCriteria] = useState(false);
  const [history, setHistory] = useState([]);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.admissionNo.toLowerCase().includes(query);

      const matchesClass =
        classFilter === "All" || student.className === classFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesSearch && matchesClass && matchesStatus;
    });
  }, [students, search, classFilter, statusFilter]);

  const stats = useMemo(() => ({
    total: students.length,
    eligible: students.filter((s) => s.status === "Eligible").length,
    promoted: students.filter((s) => s.status === "Promoted").length,
    repeating: students.filter((s) => s.status === "Repeating").length,
    review: students.filter((s) => s.status === "Review Required").length,
    notEligible: students.filter((s) => s.status === "Not Eligible").length,
  }), [students]);

  const selectedEligible = selected.filter((id) => {
    const student = students.find((s) => s.id === id);
    return student && student.status === "Eligible";
  });

  const toggleSelected = (id) => {
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const selectAllEligible = () => {
    const visibleEligible = filteredStudents
      .filter((student) => student.status === "Eligible")
      .map((student) => student.id);

    const allSelected = visibleEligible.every((id) => selected.includes(id));

    setSelected((current) =>
      allSelected
        ? current.filter((id) => !visibleEligible.includes(id))
        : [...new Set([...current, ...visibleEligible])]
    );
  };

  const promoteStudents = () => {
    if (!selectedEligible.length) return;

    const date = new Date().toISOString().slice(0, 10);
    const promotedRecords = students.filter((student) =>
      selectedEligible.includes(student.id)
    );

    setHistory((current) => [
      ...promotedRecords.map((student) => ({
        id: `${student.id}-${Date.now()}`,
        admissionNo: student.admissionNo,
        name: student.name,
        previousClass: student.className,
        newClass: student.nextClass,
        date,
        academicYear,
      })),
      ...current,
    ]);

    setStudents((current) =>
      current.map((student) => {
        if (!selectedEligible.includes(student.id)) return student;

        return {
          ...student,
          className: student.nextClass,
          status: student.nextClass === "Graduated" ? "Promoted" : "Promoted",
        };
      })
    );

    setSelected([]);
  };

  const markRepeating = () => {
    if (!selected.length) return;

    setStudents((current) =>
      current.map((student) =>
        selected.includes(student.id) && student.status !== "Promoted"
          ? { ...student, status: "Repeating" }
          : student
      )
    );

    setSelected([]);
  };

  const recalculateEligibility = () => {
    setStudents((current) =>
      current.map((student) => {
        if (student.status === "Promoted" || student.status === "Repeating") {
          return student;
        }

        const eligible =
          student.average >= minimumAverage &&
          student.attendance >= minimumAttendance;

        return {
          ...student,
          status: eligible ? "Eligible" : "Not Eligible",
        };
      })
    );

    setSelected([]);
    setShowCriteria(false);
  };

  const exportCSV = () => {
    const headers = [
      "Admission No",
      "Student",
      "Current Class",
      "Next Class",
      "Average",
      "Attendance",
      "Promotion Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.admissionNo,
      student.name,
      student.className,
      student.nextClass,
      student.average,
      student.attendance,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `SARMS-promotion-${academicYear}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setClassFilter("All");
    setStatusFilter("All");
    setSelected([]);
  };

  const tabs = ["Promotion Management", "Promotion Analytics", "Promotion History"];

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <GraduationCap size={16} />
              <span>Academics</span>
              <span>/</span>
              <span className="text-blue-600">Student Promotion</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Student Promotion & Progression
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Evaluate academic progress and manage student promotion between classes.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="2026">Academic Year 2026</option>
              <option value="2025">Academic Year 2025</option>
              <option value="2024">Academic Year 2024</option>
            </select>

            <button
              onClick={() => setShowCriteria(true)}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Filter size={16} /> Promotion Criteria
            </button>

            <button
              onClick={exportCSV}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Students"
            value={stats.total}
            detail="Students in this promotion review"
            icon={Users}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Eligible for Promotion"
            value={stats.eligible}
            detail="Meet the configured criteria"
            icon={CheckCircle2}
            color="bg-green-50 text-green-600"
          />
          <StatCard
            title="Already Promoted"
            value={stats.promoted}
            detail="Promotion completed in this session"
            icon={GraduationCap}
            color="bg-violet-50 text-violet-600"
          />
          <StatCard
            title="Require Review"
            value={stats.review + stats.notEligible}
            detail="Need a decision or further assessment"
            icon={AlertTriangle}
            color="bg-amber-50 text-amber-600"
          />
        </div>

        {/* Progression overview */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-semibold text-slate-900">Class progression</h3>
              <p className="mt-1 text-xs text-slate-500">
                Typical progression path through the school
              </p>
            </div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              Academic Year {academicYear}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {["S1", "S2", "S3", "S4", "S5", "S6"].map((item, index) => (
              <div key={item} className="flex flex-1 items-center gap-2">
                <div className="min-w-[70px] flex-1 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
                  <School className="mx-auto text-blue-600" size={20} />
                  <p className="mt-2 text-sm font-bold text-slate-900">{item}</p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    {classAnalytics[index].eligible} students
                  </p>
                </div>
                {index < 5 && (
                  <ArrowRight className="hidden shrink-0 text-slate-300 sm:block" size={18} />
                )}
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-400">
            S6 progression should be configured according to the school's graduation and completion rules.
          </p>
        </section>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`border-b-2 px-4 py-3 text-sm font-semibold transition ${
                activeTab === tab
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Promotion Management" && (
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 xl:flex-row xl:items-center">
              <div>
                <h3 className="font-semibold text-slate-900">Promotion candidates</h3>
                <p className="mt-1 text-xs text-slate-500">
                  Select eligible students to promote to their next class.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <div className="relative min-w-[200px] flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search student or admission no."
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
                >
                  <option value="All">All classes</option>
                  {["S1", "S2", "S3", "S4", "S5", "S6"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
                >
                  <option value="All">All statuses</option>
                  {["Eligible", "Not Eligible", "Review Required", "Promoted", "Repeating"].map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>

                <button
                  onClick={resetFilters}
                  title="Reset filters"
                  className="rounded-lg border border-slate-200 p-2.5 text-slate-500 hover:bg-slate-50"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
            </div>

            {/* Bulk actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-3">
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{selected.length}</span>
                selected
                <button
                  onClick={selectAllEligible}
                  className="ml-2 text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Select visible eligible
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  disabled={!selectedEligible.length}
                  onClick={promoteStudents}
                  className="flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Check size={15} />
                  Promote ({selectedEligible.length})
                </button>
                <button
                  disabled={!selected.length}
                  onClick={markRepeating}
                  className="flex items-center gap-2 rounded-lg border border-amber-200 bg-white px-3 py-2 text-xs font-semibold text-amber-700 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <RefreshCw size={15} /> Mark as Repeating
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4">
                      <input
                        type="checkbox"
                        checked={
                          filteredStudents.filter((s) => s.status === "Eligible").length > 0 &&
                          filteredStudents
                            .filter((s) => s.status === "Eligible")
                            .every((s) => selected.includes(s.id))
                        }
                        onChange={selectAllEligible}
                        aria-label="Select all eligible students"
                      />
                    </th>
                    <th className="px-5 py-4 font-semibold">Student</th>
                    <th className="px-5 py-4 font-semibold">Admission No.</th>
                    <th className="px-5 py-4 font-semibold">Current Class</th>
                    <th className="px-5 py-4 font-semibold">Next Class</th>
                    <th className="px-5 py-4 font-semibold">Average</th>
                    <th className="px-5 py-4 font-semibold">Attendance</th>
                    <th className="px-5 py-4 font-semibold">Eligibility</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <input
                          type="checkbox"
                          checked={selected.includes(student.id)}
                          disabled={student.status !== "Eligible"}
                          onChange={() => toggleSelected(student.id)}
                          aria-label={`Select ${student.name}`}
                        />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                            {student.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                          </div>
                          <span className="text-sm font-semibold text-slate-800">
                            {student.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {student.admissionNo}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold">
                          {student.className}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm font-medium text-blue-700">
                        {student.nextClass}
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-sm font-semibold ${
                          student.average >= minimumAverage
                            ? "text-green-600"
                            : "text-red-600"
                        }`}>
                          {student.average}%
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span className={`text-sm font-semibold ${
                          student.attendance >= minimumAttendance
                            ? "text-green-600"
                            : "text-red-600"
                        }`}>
                          {student.attendance}%
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={student.status} />
                      </td>
                    </tr>
                  ))}

                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="8" className="px-5 py-12 text-center text-sm text-slate-500">
                        No students match the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-500">
              Showing {filteredStudents.length} students
            </div>
          </section>
        )}

        {activeTab === "Promotion Analytics" && (
          <div className="space-y-5">
            <div className="grid gap-4 sm:grid-cols-3">
              <StatCard
                title="Promotion Rate"
                value="89.5%"
                detail="Illustrative historical rate"
                icon={TrendingUp}
                color="bg-green-50 text-green-600"
              />
              <StatCard
                title="Repeat Rate"
                value="8.2%"
                detail="Illustrative historical rate"
                icon={RefreshCw}
                color="bg-amber-50 text-amber-600"
              />
              <StatCard
                title="Students Graduated"
                value="132"
                detail="Illustrative S6 completion count"
                icon={GraduationCap}
                color="bg-violet-50 text-violet-600"
              />
            </div>

            <div className="grid gap-5 xl:grid-cols-2">
              <ChartCard
                title="Promotion trends"
                subtitle="Historical promotion, repetition, and pending rates"
              >
                <div className="h-[310px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="year" tickLine={false} axisLine={false} />
                      <YAxis domain={[0, 100]} tickLine={false} axisLine={false} unit="%" />
                      <Tooltip formatter={(value) => `${value}%`} />
                      <Legend />
                      <Area type="monotone" dataKey="promoted" name="Promoted" stroke="#16a34a" fill="#16a34a" fillOpacity={0.12} strokeWidth={2} />
                      <Area type="monotone" dataKey="repeated" name="Repeated" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.12} strokeWidth={2} />
                      <Area type="monotone" dataKey="pending" name="Pending" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Promotion outcomes"
                subtitle="Distribution of historical promotion decisions"
              >
                <div className="h-[310px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={outcomeData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="45%"
                        innerRadius={65}
                        outerRadius={105}
                        paddingAngle={3}
                      >
                        {outcomeData.map((item) => (
                          <Cell key={item.name} fill={item.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Promotion by class"
                subtitle="Eligible students compared with promoted and repeated"
              >
                <div className="h-[310px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classAnalytics}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="className" tickLine={false} axisLine={false} />
                      <YAxis tickLine={false} axisLine={false} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="promoted" name="Promoted" fill="#16a34a" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="repeated" name="Repeated" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Class eligibility overview"
                subtitle="Number of students assessed in each class"
              >
                <div className="space-y-5 pt-2">
                  {classAnalytics.map((item) => (
                    <div key={item.className}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="font-semibold text-slate-700">{item.className}</span>
                        <span className="text-slate-500">
                          {item.promoted} / {item.eligible} promoted
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-green-500"
                          style={{ width: `${(item.promoted / item.eligible) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </ChartCard>
            </div>
          </div>
        )}

        {activeTab === "Promotion History" && (
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-200 p-5">
              <h3 className="font-semibold text-slate-900">Promotion history</h3>
              <p className="mt-1 text-xs text-slate-500">
                Promotion actions performed during this session.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Student</th>
                    <th className="px-5 py-4">Admission No.</th>
                    <th className="px-5 py-4">Previous class</th>
                    <th className="px-5 py-4">New class</th>
                    <th className="px-5 py-4">Academic year</th>
                    <th className="px-5 py-4">Date promoted</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {history.map((item) => (
                    <tr key={item.id}>
                      <td className="px-5 py-4 text-sm font-semibold text-slate-800">{item.name}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{item.admissionNo}</td>
                      <td className="px-5 py-4 text-sm text-slate-600">{item.previousClass}</td>
                      <td className="px-5 py-4 text-sm font-semibold text-green-700">{item.newClass}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{item.academicYear}</td>
                      <td className="px-5 py-4 text-sm text-slate-500">{item.date}</td>
                    </tr>
                  ))}
                  {history.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-5 py-14 text-center">
                        <History className="mx-auto text-slate-300" size={30} />
                        <p className="mt-3 text-sm font-semibold text-slate-700">
                          No promotion history yet
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Completed promotion actions will appear here.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div className="flex flex-wrap justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400">
          <span>SARMS · Student Promotion & Progression</span>
          <span>Academic Year {academicYear}</span>
        </div>
      </div>

      {/* Promotion criteria modal */}
      {showCriteria && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-bold text-slate-900">Promotion criteria</h2>
                <p className="mt-1 text-xs text-slate-500">
                  Configure the eligibility thresholds.
                </p>
              </div>
              <button
                onClick={() => setShowCriteria(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Minimum academic average
                </span>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minimumAverage}
                    onChange={(e) => setMinimumAverage(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                  <span className="w-14 text-right text-sm font-bold text-slate-800">
                    {minimumAverage}%
                  </span>
                </div>
              </label>

              <label className="block">
                <span className="text-sm font-medium text-slate-700">
                  Minimum attendance
                </span>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={minimumAttendance}
                    onChange={(e) => setMinimumAttendance(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                  <span className="w-14 text-right text-sm font-bold text-slate-800">
                    {minimumAttendance}%
                  </span>
                </div>
              </label>

              <div className="rounded-lg bg-amber-50 p-3 text-xs leading-5 text-amber-800">
                These thresholds are configurable examples, not an assertion of official Rwanda promotion policy. Confirm the school's approved academic regulations before applying them.
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-200 p-5">
              <button
                onClick={() => setShowCriteria(false)}
                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={recalculateEligibility}
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Recalculate eligibility
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
