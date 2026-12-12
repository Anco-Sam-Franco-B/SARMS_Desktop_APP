
import { useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  ClipboardList,
  CheckCircle2,
  Clock3,
  Search,
  Download,
  Plus,
  Eye,
  Check,
  X,
  GraduationCap,
  TrendingUp,
  UserRound,
  FileText,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const initialApplications = [
  {
    id: 1,
    applicationNo: "ADM-2026-001",
    firstName: "Eric",
    lastName: "Mugisha",
    gender: "Male",
    dob: "2012-04-15",
    className: "S1",
    previousSchool: "Green Hills Primary",
    guardian: "Jean Claude",
    phone: "+250 788 123 456",
    email: "jean@example.com",
    applicationDate: "2026-01-05",
    status: "Approved",
    academicYear: "2026",
  },
  {
    id: 2,
    applicationNo: "ADM-2026-002",
    firstName: "Aline",
    lastName: "Uwase",
    gender: "Female",
    dob: "2011-08-21",
    className: "S2",
    previousSchool: "Bright Future School",
    guardian: "Marie Claire",
    phone: "+250 788 222 333",
    email: "marie@example.com",
    applicationDate: "2026-01-08",
    status: "Pending",
    academicYear: "2026",
  },
  {
    id: 3,
    applicationNo: "ADM-2026-003",
    firstName: "David",
    lastName: "Niyonzima",
    gender: "Male",
    dob: "2010-02-11",
    className: "S3",
    previousSchool: "St. Peter School",
    guardian: "Emmanuel N.",
    phone: "+250 788 333 444",
    email: "emmanuel@example.com",
    applicationDate: "2026-01-10",
    status: "Under Review",
    academicYear: "2026",
  },
  {
    id: 4,
    applicationNo: "ADM-2026-004",
    firstName: "Grace",
    lastName: "Ingabire",
    gender: "Female",
    dob: "2013-06-19",
    className: "S1",
    previousSchool: "Little Angels School",
    guardian: "Alice Mukamana",
    phone: "+250 788 444 555",
    email: "alice@example.com",
    applicationDate: "2026-01-12",
    status: "Rejected",
    academicYear: "2026",
  },
  {
    id: 5,
    applicationNo: "ADM-2026-005",
    firstName: "Patrick",
    lastName: "Habimana",
    gender: "Male",
    dob: "2012-11-03",
    className: "S1",
    previousSchool: "Hope Academy",
    guardian: "Peter H.",
    phone: "+250 788 555 666",
    email: "peter@example.com",
    applicationDate: "2026-01-15",
    status: "Pending",
    academicYear: "2026",
  },
  {
    id: 6,
    applicationNo: "ADM-2026-006",
    firstName: "Diane",
    lastName: "Mukamana",
    gender: "Female",
    dob: "2010-09-14",
    className: "S3",
    previousSchool: "Sunrise School",
    guardian: "Josephine M.",
    phone: "+250 788 666 777",
    email: "josephine@example.com",
    applicationDate: "2026-01-17",
    status: "Approved",
    academicYear: "2026",
  },
  {
    id: 7,
    applicationNo: "ADM-2026-007",
    firstName: "Samuel",
    lastName: "Kamanzi",
    gender: "Male",
    dob: "2009-12-20",
    className: "S4",
    previousSchool: "Excellence Academy",
    guardian: "Paul K.",
    phone: "+250 788 777 888",
    email: "paul@example.com",
    applicationDate: "2026-01-19",
    status: "Under Review",
    academicYear: "2026",
  },
  {
    id: 8,
    applicationNo: "ADM-2026-008",
    firstName: "Claudine",
    lastName: "Umutoni",
    gender: "Female",
    dob: "2011-03-25",
    className: "S2",
    previousSchool: "Future Leaders School",
    guardian: "Rose U.",
    phone: "+250 788 888 999",
    email: "rose@example.com",
    applicationDate: "2026-01-21",
    status: "Approved",
    academicYear: "2026",
  },
];

const enrollmentTrend = [
  { month: "Jan", applications: 85, enrolled: 62 },
  { month: "Feb", applications: 110, enrolled: 87 },
  { month: "Mar", applications: 95, enrolled: 76 },
  { month: "Apr", applications: 130, enrolled: 105 },
  { month: "May", applications: 145, enrolled: 119 },
  { month: "Jun", applications: 120, enrolled: 98 },
  { month: "Jul", applications: 165, enrolled: 140 },
  { month: "Aug", applications: 190, enrolled: 165 },
  { month: "Sep", applications: 155, enrolled: 132 },
  { month: "Oct", applications: 125, enrolled: 104 },
  { month: "Nov", applications: 90, enrolled: 70 },
  { month: "Dec", applications: 75, enrolled: 58 },
];

const classEnrollment = [
  { className: "S1", students: 185 },
  { className: "S2", students: 210 },
  { className: "S3", students: 195 },
  { className: "S4", students: 225 },
  { className: "S5", students: 160 },
  { className: "S6", students: 145 },
];

const genderData = [
  { name: "Male", value: 680, color: "#2563eb" },
  { name: "Female", value: 570, color: "#a78bfa" },
];

const outcomeData = [
  { name: "Approved", value: 720, color: "#16a34a" },
  { name: "Pending", value: 180, color: "#f59e0b" },
  { name: "Under Review", value: 95, color: "#3b82f6" },
  { name: "Rejected", value: 55, color: "#ef4444" },
];

const emptyForm = {
  firstName: "",
  lastName: "",
  gender: "Male",
  dob: "",
  className: "S1",
  previousSchool: "",
  guardian: "",
  phone: "",
  email: "",
};

const statusStyles = {
  Approved: "bg-green-50 text-green-700 border-green-200",
  Pending: "bg-amber-50 text-amber-700 border-amber-200",
  "Under Review": "bg-blue-50 text-blue-700 border-blue-200",
  Rejected: "bg-red-50 text-red-700 border-red-200",
};

function StatCard({ title, value, change, icon: Icon, color, description }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </h3>
        </div>
        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs">
        <span className="font-semibold text-green-600">{change}</span>
        <span className="text-slate-400">{description}</span>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children, action }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${
        statusStyles[status] || "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function ApplicationModal({ application, onClose, onStatusChange }) {
  if (!application) return null;

  const fields = [
    ["Application number", application.applicationNo],
    ["Student name", `${application.firstName} ${application.lastName}`],
    ["Gender", application.gender],
    ["Date of birth", application.dob],
    ["Requested class", application.className],
    ["Previous school", application.previousSchool || "Not provided"],
    ["Guardian", application.guardian],
    ["Guardian phone", application.phone],
    ["Guardian email", application.email],
    ["Application date", application.applicationDate],
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Application details
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {application.applicationNo}
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {fields.map(([label, value]) => (
            <div key={label} className="rounded-lg bg-slate-50 p-3">
              <p className="text-xs text-slate-500">{label}</p>
              <p className="mt-1 break-words text-sm font-medium text-slate-800">
                {value}
              </p>
            </div>
          ))}
          <div className="sm:col-span-2">
            <p className="mb-2 text-xs text-slate-500">Application status</p>
            <StatusBadge status={application.status} />
          </div>
        </div>

        <div className="flex flex-wrap justify-end gap-2 border-t border-slate-200 p-5">
          <button
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Close
          </button>
          {application.status !== "Approved" && (
            <button
              onClick={() => onStatusChange(application.id, "Approved")}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
            >
              <Check size={16} /> Approve
            </button>
          )}
          {application.status !== "Rejected" && (
            <button
              onClick={() => onStatusChange(application.id, "Rejected")}
              className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
            >
              <X size={16} /> Reject
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function NewApplicationModal({ onClose, onCreate }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = (event) => {
    event.preventDefault();

    if (
      !form.firstName.trim() ||
      !form.lastName.trim() ||
      !form.dob ||
      !form.guardian.trim() ||
      !form.phone.trim()
    ) {
      setError("Complete all required fields before submitting.");
      return;
    }

    onCreate(form);
  };

  const inputClass =
    "mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <form
        onSubmit={submit}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-slate-200 p-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              New admission application
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Enter the applicant and guardian information.
            </p>
          </div>
          <button type="button" onClick={onClose} className="text-slate-500">
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2">
          <label className="text-sm font-medium text-slate-700">
            First name *
            <input
              className={inputClass}
              value={form.firstName}
              onChange={(e) => update("firstName", e.target.value)}
              placeholder="First name"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Last name *
            <input
              className={inputClass}
              value={form.lastName}
              onChange={(e) => update("lastName", e.target.value)}
              placeholder="Last name"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Gender
            <select
              className={inputClass}
              value={form.gender}
              onChange={(e) => update("gender", e.target.value)}
            >
              <option>Male</option>
              <option>Female</option>
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Date of birth *
            <input
              type="date"
              className={inputClass}
              value={form.dob}
              onChange={(e) => update("dob", e.target.value)}
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Applying for
            <select
              className={inputClass}
              value={form.className}
              onChange={(e) => update("className", e.target.value)}
            >
              {["S1", "S2", "S3", "S4", "S5", "S6"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium text-slate-700">
            Previous school
            <input
              className={inputClass}
              value={form.previousSchool}
              onChange={(e) => update("previousSchool", e.target.value)}
              placeholder="Previous school"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Parent / guardian *
            <input
              className={inputClass}
              value={form.guardian}
              onChange={(e) => update("guardian", e.target.value)}
              placeholder="Guardian full name"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Guardian phone *
            <input
              className={inputClass}
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
              placeholder="+250..."
            />
          </label>
          <label className="text-sm font-medium text-slate-700 sm:col-span-2">
            Guardian email
            <input
              type="email"
              className={inputClass}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
              placeholder="example@email.com"
            />
          </label>
          {error && (
            <p className="text-sm text-red-600 sm:col-span-2">{error}</p>
          )}
        </div>

        <div className="flex justify-end gap-2 border-t border-slate-200 p-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={16} /> Submit application
          </button>
        </div>
      </form>
    </div>
  );
}

export default function EnrollmentsAdmissions() {
  const [applications, setApplications] = useState(initialApplications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [yearFilter, setYearFilter] = useState("2026");
  const [activeTab, setActiveTab] = useState("Applications");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const stats = useMemo(() => {
    const yearApplications = applications.filter(
      (item) => item.academicYear === yearFilter
    );

    return {
      total: yearApplications.length,
      approved: yearApplications.filter((item) => item.status === "Approved").length,
      pending: yearApplications.filter((item) => item.status === "Pending").length,
      review: yearApplications.filter((item) => item.status === "Under Review").length,
      rejected: yearApplications.filter((item) => item.status === "Rejected").length,
    };
  }, [applications, yearFilter]);

  const filteredApplications = useMemo(() => {
    return applications.filter((item) => {
      const query = search.toLowerCase();

      const matchesSearch =
        `${item.firstName} ${item.lastName}`.toLowerCase().includes(query) ||
        item.applicationNo.toLowerCase().includes(query) ||
        item.guardian.toLowerCase().includes(query) ||
        item.phone.includes(query);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesClass =
        classFilter === "All" || item.className === classFilter;

      const matchesYear = item.academicYear === yearFilter;

      return matchesSearch && matchesStatus && matchesClass && matchesYear;
    });
  }, [applications, search, statusFilter, classFilter, yearFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredApplications.length / pageSize));

  const paginatedApplications = filteredApplications.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  const updateStatus = (id, status) => {
    setApplications((current) =>
      current.map((item) => (item.id === id ? { ...item, status } : item))
    );

    setSelectedApplication((current) =>
      current?.id === id ? { ...current, status } : current
    );
  };

  const createApplication = (form) => {
    const newApplication = {
      ...form,
      id: Date.now(),
      applicationNo: `ADM-${yearFilter}-${String(applications.length + 1).padStart(3, "0")}`,
      applicationDate: new Date().toISOString().slice(0, 10),
      status: "Pending",
      academicYear: yearFilter,
    };

    setApplications((current) => [newApplication, ...current]);
    setShowCreateModal(false);
    setPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Application No",
      "First Name",
      "Last Name",
      "Gender",
      "Class",
      "Guardian",
      "Phone",
      "Application Date",
      "Status",
      "Academic Year",
    ];

    const rows = filteredApplications.map((item) => [
      item.applicationNo,
      item.firstName,
      item.lastName,
      item.gender,
      item.className,
      item.guardian,
      item.phone,
      item.applicationDate,
      item.status,
      item.academicYear,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `SARMS-admissions-${yearFilter}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setClassFilter("All");
    setPage(1);
  };

  const tabs = ["Applications", "Enrollment Analytics"];

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        {/* Page heading */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <GraduationCap size={16} />
              <span>Student Management</span>
              <span>/</span>
              <span className="text-blue-600">Enrollments & Admissions</span>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Enrollments & Admissions
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage student applications, admissions, and enrollment performance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={yearFilter}
              onChange={(e) => {
                setYearFilter(e.target.value);
                setPage(1);
              }}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium outline-none focus:border-blue-500"
            >
              <option value="2026">Academic Year 2026</option>
              <option value="2025">Academic Year 2025</option>
              <option value="2024">Academic Year 2024</option>
            </select>

            <button
              onClick={exportCSV}
              className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Download size={16} /> Export
            </button>

            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
            >
              <Plus size={17} /> New Application
            </button>
          </div>
        </div>

        {/* KPI cards */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Applications"
            value={stats.total.toLocaleString()}
            change="+12.8%"
            description="compared to last year"
            icon={ClipboardList}
            color="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Approved Admissions"
            value={stats.approved.toLocaleString()}
            change={`${stats.total ? Math.round((stats.approved / stats.total) * 100) : 0}%`}
            description="of current applications"
            icon={CheckCircle2}
            color="bg-green-50 text-green-600"
          />
          <StatCard
            title="Pending Applications"
            value={stats.pending.toLocaleString()}
            change="Needs attention"
            description="awaiting a decision"
            icon={Clock3}
            color="bg-amber-50 text-amber-600"
          />
          <StatCard
            title="Under Review"
            value={stats.review.toLocaleString()}
            change="In progress"
            description="being evaluated"
            icon={FileText}
            color="bg-violet-50 text-violet-600"
          />
        </div>

        {/* Admission funnel */}
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900">
                  Admission progress
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Application status breakdown for {yearFilter}
                </p>
              </div>
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {stats.total} applications
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { label: "Approved", value: stats.approved, color: "bg-green-500" },
                { label: "Pending", value: stats.pending, color: "bg-amber-500" },
                { label: "Under Review", value: stats.review, color: "bg-blue-500" },
                { label: "Rejected", value: stats.rejected, color: "bg-red-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">{item.label}</span>
                    <span className="text-sm font-bold text-slate-800">
                      {item.value}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color}`}
                      style={{
                        width: `${stats.total ? (item.value / stats.total) * 100 : 0}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 p-4">
              <div>
                <p className="text-xs text-slate-500">Admission conversion rate</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {stats.total
                    ? `${((stats.approved / stats.total) * 100).toFixed(1)}%`
                    : "0%"}
                </p>
              </div>
              <div className="flex items-center gap-2 text-sm text-green-600">
                <TrendingUp size={17} />
                Approved applications
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900">Quick actions</h3>
            <p className="mt-1 text-xs text-slate-500">
              Common admission tasks
            </p>

            <div className="mt-5 space-y-3">
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex w-full items-center gap-3 rounded-lg border border-slate-200 p-3 text-left hover:border-blue-300 hover:bg-blue-50/50"
              >
                <span className="rounded-lg bg-blue-50 p-2 text-blue-600">
                  <UserPlus size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    Register applicant
                  </span>
                  <span className="text-xs text-slate-500">
                    Create a new admission application
                  </span>
                </span>
              </button>

              <button
                onClick={() => {
                  setStatusFilter("Pending");
                  setActiveTab("Applications");
                  setPage(1);
                }}
                className="flex w-full items-center gap-3 rounded-lg border border-slate-200 p-3 text-left hover:border-amber-300 hover:bg-amber-50/50"
              >
                <span className="rounded-lg bg-amber-50 p-2 text-amber-600">
                  <Clock3 size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    Review pending
                  </span>
                  <span className="text-xs text-slate-500">
                    View applications awaiting decisions
                  </span>
                </span>
              </button>

              <button
                onClick={exportCSV}
                className="flex w-full items-center gap-3 rounded-lg border border-slate-200 p-3 text-left hover:bg-slate-50"
              >
                <span className="rounded-lg bg-green-50 p-2 text-green-600">
                  <Download size={18} />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-slate-800">
                    Export applications
                  </span>
                  <span className="text-xs text-slate-500">
                    Download filtered application records
                  </span>
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-slate-200">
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

        {activeTab === "Applications" ? (
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 lg:flex-row lg:items-center">
              <div>
                <h3 className="font-semibold text-slate-900">
                  Admission applications
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Review and manage student admission requests.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative min-w-[220px] flex-1">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => {
                      setSearch(e.target.value);
                      setPage(1);
                    }}
                    placeholder="Search applicant, ID, guardian..."
                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setPage(1);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
                >
                  <option value="All">All statuses</option>
                  <option value="Pending">Pending</option>
                  <option value="Under Review">Under Review</option>
                  <option value="Approved">Approved</option>
                  <option value="Rejected">Rejected</option>
                </select>

                <select
                  value={classFilter}
                  onChange={(e) => {
                    setClassFilter(e.target.value);
                    setPage(1);
                  }}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none"
                >
                  <option value="All">All classes</option>
                  {["S1", "S2", "S3", "S4", "S5", "S6"].map((item) => (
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

            <div className="overflow-x-auto">
              <table className="w-full min-w-[950px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">Applicant</th>
                    <th className="px-5 py-4 font-semibold">Application ID</th>
                    <th className="px-5 py-4 font-semibold">Class</th>
                    <th className="px-5 py-4 font-semibold">Guardian contact</th>
                    <th className="px-5 py-4 font-semibold">Date applied</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                    <th className="px-5 py-4 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginatedApplications.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                            {item.firstName[0]}
                            {item.lastName[0]}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {item.firstName} {item.lastName}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {item.gender}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-sm font-medium text-slate-600">
                        {item.applicationNo}
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                          {item.className}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-700">
                          {item.guardian}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">{item.phone}</p>
                      </td>
                      <td className="px-5 py-4 text-sm text-slate-500">
                        {item.applicationDate}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={item.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-1">
                          <button
                            onClick={() => setSelectedApplication(item)}
                            title="View application"
                            className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                          >
                            <Eye size={17} />
                          </button>
                          {item.status !== "Approved" && (
                            <button
                              onClick={() => updateStatus(item.id, "Approved")}
                              title="Approve"
                              className="rounded-lg p-2 text-slate-500 hover:bg-green-50 hover:text-green-600"
                            >
                              <Check size={17} />
                            </button>
                          )}
                          {item.status !== "Rejected" && (
                            <button
                              onClick={() => updateStatus(item.id, "Rejected")}
                              title="Reject"
                              className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                            >
                              <X size={17} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}

                  {paginatedApplications.length === 0 && (
                    <tr>
                      <td colSpan="7" className="px-5 py-14 text-center">
                        <ClipboardList
                          size={30}
                          className="mx-auto text-slate-300"
                        />
                        <p className="mt-3 text-sm font-semibold text-slate-700">
                          No applications found
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Try changing your search or filters.
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-slate-200 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Showing{" "}
                {filteredApplications.length
                  ? (page - 1) * pageSize + 1
                  : 0}
                {" "}to{" "}
                {Math.min(page * pageSize, filteredApplications.length)}
                {" "}of {filteredApplications.length} applications
              </p>
              <div className="flex items-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="px-2 text-sm text-slate-600">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => current + 1)}
                  className="rounded-lg border border-slate-200 p-2 text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </section>
        ) : (
          <div className="space-y-5">
            <div className="grid gap-5 xl:grid-cols-2">
              <ChartCard
                title="Applications vs successful enrollment"
                subtitle="Monthly application and enrollment trend"
              >
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={enrollmentTrend}>
                      <defs>
                        <linearGradient id="applicationsFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="enrolledFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#16a34a" stopOpacity={0.2} />
                          <stop offset="95%" stopColor="#16a34a" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <Tooltip />
                      <Legend />
                      <Area type="monotone" dataKey="applications" name="Applications" stroke="#2563eb" fill="url(#applicationsFill)" strokeWidth={2} />
                      <Area type="monotone" dataKey="enrolled" name="Enrolled" stroke="#16a34a" fill="url(#enrolledFill)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Admission outcomes"
                subtitle="Distribution of application decisions"
              >
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={outcomeData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="48%"
                        innerRadius={65}
                        outerRadius={105}
                        paddingAngle={3}
                      >
                        {outcomeData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Enrollment by class"
                subtitle="Current student distribution across classes"
              >
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classEnrollment} barSize={34}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="className" tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <YAxis tickLine={false} axisLine={false} tick={{ fontSize: 12, fill: "#64748b" }} />
                      <Tooltip />
                      <Bar dataKey="students" name="Students" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Enrollment by gender"
                subtitle="Student demographic distribution"
              >
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={genderData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="48%"
                        outerRadius={100}
                        paddingAngle={4}
                      >
                        {genderData.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <h3 className="font-semibold text-slate-900">
                Analytics interpretation
              </h3>
              <div className="mt-4 grid gap-4 md:grid-cols-3">
                <div className="rounded-lg bg-blue-50 p-4">
                  <TrendingUp className="text-blue-600" size={20} />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    Enrollment trend
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Compare applications received with students successfully enrolled each month.
                  </p>
                </div>
                <div className="rounded-lg bg-green-50 p-4">
                  <Users className="text-green-600" size={20} />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    Class distribution
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Identify classes with high enrollment and monitor available capacity.
                  </p>
                </div>
                <div className="rounded-lg bg-violet-50 p-4">
                  <UserRound className="text-violet-600" size={20} />
                  <p className="mt-3 text-sm font-semibold text-slate-800">
                    Student demographics
                  </p>
                  <p className="mt-1 text-xs leading-5 text-slate-600">
                    Review gender distribution to support accurate school reporting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-400">
          <p>SARMS · Enrollments & Admissions</p>
          <p>Academic Year {yearFilter}</p>
        </div>
      </div>

      {selectedApplication && (
        <ApplicationModal
          application={selectedApplication}
          onClose={() => setSelectedApplication(null)}
          onStatusChange={updateStatus}
        />
      )}

      {showCreateModal && (
        <NewApplicationModal
          onClose={() => setShowCreateModal(false)}
          onCreate={createApplication}
        />
      )}
    </div>
  );
}
