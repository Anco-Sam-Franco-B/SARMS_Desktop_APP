
import React, { useState } from "react";
import {
  FileText,
  Download,
  Printer,
  Search,
  Users,
  GraduationCap,
  ClipboardCheck,
  Wallet,
  BookOpen,
  TrendingUp,
  FileSpreadsheet,
  FileDown,
  File,
  MoreHorizontal,
  Eye,
  ArrowUpRight,
  Filter,
  School,
  Plus,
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
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// ==========================================
// SAMPLE DATA
// ==========================================

const reportStats = [
  {
    title: "Total Reports",
    value: "248",
    change: "+18.5%",
    icon: FileText,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Students Covered",
    value: "1,250",
    change: "+12.5%",
    icon: Users,
    color: "bg-purple-50 text-purple-600",
  },
  {
    title: "Attendance Rate",
    value: "93.6%",
    change: "+2.4%",
    icon: ClipboardCheck,
    color: "bg-green-50 text-green-600",
  },
  {
    title: "Academic Pass Rate",
    value: "95.2%",
    change: "+4.8%",
    icon: GraduationCap,
    color: "bg-orange-50 text-orange-600",
  },
];

const reportTrend = [
  { month: "Jan", reports: 12, previous: 8 },
  { month: "Feb", reports: 18, previous: 11 },
  { month: "Mar", reports: 15, previous: 13 },
  { month: "Apr", reports: 25, previous: 17 },
  { month: "May", reports: 22, previous: 19 },
  { month: "Jun", reports: 32, previous: 23 },
  { month: "Jul", reports: 28, previous: 24 },
  { month: "Aug", reports: 38, previous: 29 },
  { month: "Sep", reports: 35, previous: 31 },
  { month: "Oct", reports: 45, previous: 34 },
  { month: "Nov", reports: 42, previous: 37 },
  { month: "Dec", reports: 50, previous: 40 },
];

const categoryData = [
  { name: "Academic", value: 38, color: "#3B82F6" },
  { name: "Attendance", value: 25, color: "#22C55E" },
  { name: "Financial", value: 20, color: "#A78BFA" },
  { name: "Students", value: 17, color: "#F59E0B" },
];

const recentReports = [
  {
    id: "RPT-001",
    name: "Student Enrollment Report",
    category: "Students",
    date: "10 Nov 2026",
    format: "PDF",
    status: "Completed",
    icon: FileDown,
    color: "text-red-500 bg-red-50",
  },
  {
    id: "RPT-002",
    name: "Term II Academic Performance",
    category: "Academic",
    date: "09 Nov 2026",
    format: "Excel",
    status: "Completed",
    icon: FileSpreadsheet,
    color: "text-green-600 bg-green-50",
  },
  {
    id: "RPT-003",
    name: "Monthly Attendance Report",
    category: "Attendance",
    date: "08 Nov 2026",
    format: "PDF",
    status: "Completed",
    icon: FileDown,
    color: "text-red-500 bg-red-50",
  },
  {
    id: "RPT-004",
    name: "School Fee Collection",
    category: "Financial",
    date: "07 Nov 2026",
    format: "CSV",
    status: "Processing",
    icon: File,
    color: "text-blue-500 bg-blue-50",
  },
  {
    id: "RPT-005",
    name: "Teacher Performance Report",
    category: "Teachers",
    date: "05 Nov 2026",
    format: "Excel",
    status: "Completed",
    icon: FileSpreadsheet,
    color: "text-green-600 bg-green-50",
  },
];

const reportTypes = [
  {
    title: "Student Reports",
    description: "Enrollment, demographics, student records and transfers.",
    icon: Users,
    color: "bg-blue-50 text-blue-600",
    count: "12 report types",
  },
  {
    title: "Academic Reports",
    description: "Grades, GPA, rankings, examination and class performance.",
    icon: GraduationCap,
    color: "bg-purple-50 text-purple-600",
    count: "15 report types",
  },
  {
    title: "Attendance Reports",
    description: "Daily attendance, absenteeism and attendance trends.",
    icon: ClipboardCheck,
    color: "bg-green-50 text-green-600",
    count: "8 report types",
  },
  {
    title: "Financial Reports",
    description: "School fees, payments, balances and financial summaries.",
    icon: Wallet,
    color: "bg-orange-50 text-orange-600",
    count: "10 report types",
  },
  {
    title: "Teacher Reports",
    description: "Teacher records, workload and class assignments.",
    icon: BookOpen,
    color: "bg-pink-50 text-pink-600",
    count: "7 report types",
  },
  {
    title: "Class Reports",
    description: "Class enrollment, subject allocation and class rankings.",
    icon: School,
    color: "bg-indigo-50 text-indigo-600",
    count: "9 report types",
  },
];

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-200/50">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
          <Icon size={21} />
        </div>

        <span className="flex items-center gap-1 rounded-md bg-green-50 px-2 py-1 text-[10px] font-semibold text-green-600">
          <TrendingUp size={12} />
          {item.change}
        </span>
      </div>

      <p className="mt-5 text-xs font-medium text-gray-500">
        {item.title}
      </p>

      <h2 className="mt-1 text-2xl font-bold text-gray-900">
        {item.value}
      </h2>
    </div>
  );
}

function SectionHeader({ title, description, children }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-sm font-bold text-gray-900">{title}</h2>
        <p className="mt-1 text-xs text-gray-400">{description}</p>
      </div>

      {children}
    </div>
  );
}

function ReportStatus({ status }) {
  const completed = status === "Completed";

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
      completed
        ? "bg-green-50 text-green-700"
        : "bg-orange-50 text-orange-600"
    }`}>
      <span className={`h-1.5 w-1.5 rounded-full ${
        completed ? "bg-green-500" : "bg-orange-500"
      }`} />
      {status}
    </span>
  );
}

// ==========================================
// MAIN REPORTS PAGE
// ==========================================

function Reports() {
  const [period, setPeriod] = useState("12 Months");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [academicYear, setAcademicYear] = useState("2026");
  const [term, setTerm] = useState("Term II");

  const currentYear = new Date().getFullYear();

  const filteredReports = recentReports.filter((report) => {
    const matchesCategory =
      category === "All" || report.category === category;

    const matchesSearch =
      report.name.toLowerCase().includes(search.toLowerCase()) ||
      report.id.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleGenerate = (report) => {
    console.log("Generate report:", report);
    // Connect to your backend report generation endpoint.
  };

  const handleExport = (report) => {
    console.log("Export report:", report);
    // Connect to PDF / Excel / CSV export service.
  };

  return (
    <div className="min-h-full w-full bg-[#f8fafc] p-4 sm:p-6 lg:p-7">

      {/* HEADER */}
      <header className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">

        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
            <span>Workspace</span>
            <span>/</span>
            <span className="font-medium text-gray-600">Reports & Analytics</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Reports & Analytics
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Generate, analyze and export your school's academic and administrative reports.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex h-10 items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 text-xs font-semibold text-gray-600 transition hover:bg-gray-50"
          >
            <Printer size={15} />
            Print
          </button>

          <button
            onClick={() => handleGenerate("custom")}
            className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={16} />
            Generate Report
          </button>
        </div>
      </header>

      {/* FILTERS */}
      <section className="mb-7 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white p-4">

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Filter size={17} />
          </div>

          <span className="text-xs font-semibold text-gray-700">
            Report Filters
          </span>
        </div>

        <div className="flex flex-wrap gap-2">

          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            className="h-9 rounded-lg border border-gray-200 bg-gray-50 px-3 text-xs outline-none focus:border-blue-400"
          >
            <option value="2026">Academic Year 2026</option>
            <option value="2025">Academic Year 2025</option>
            <option value="2024">Academic Year 2024</option>
          </select>

          <select
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            className="h-9 rounded-lg border border-gray-200 bg-gray-50 px-3 text-xs outline-none focus:border-blue-400"
          >
            <option>Term I</option>
            <option>Term II</option>
            <option>Term III</option>
            <option>All Terms</option>
          </select>

          <button
            onClick={() => {
              setAcademicYear(String(currentYear));
              setTerm("Term II");
              setCategory("All");
              setSearch("");
            }}
            className="flex h-9 items-center gap-2 rounded-lg border border-gray-200 px-3 text-xs font-medium text-gray-500 hover:bg-gray-50"
          >
            <RefreshCw size={13} />
            Reset
          </button>
        </div>
      </section>

      {/* REPORT STATISTICS */}
      <section className="mb-8">
        <SectionHeader
          title="Reporting Overview"
          description="Summary of school reporting and academic indicators."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {reportStats.map((item) => (
            <StatCard key={item.title} item={item} />
          ))}
        </div>
      </section>

      {/* ANALYTICS */}
      <section className="mb-8 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* REPORT GENERATION TREND */}
        <div className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">

          <SectionHeader
            title="Report Generation Trends"
            description="Monthly generated reports compared with the previous year."
          >
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="h-9 rounded-lg border border-gray-200 bg-gray-50 px-3 text-xs outline-none"
            >
              <option>12 Months</option>
              <option>6 Months</option>
              <option>3 Months</option>
            </select>
          </SectionHeader>

          <div className="mb-4 flex items-center gap-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">248</h3>
              <p className="text-[10px] text-gray-400">Generated reports</p>
            </div>

            <span className="flex items-center gap-1 text-xs font-semibold text-green-600">
              <TrendingUp size={14} />
              18.5% growth
            </span>
          </div>

          <div className="h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={
                  period === "3 Months"
                    ? reportTrend.slice(-3)
                    : period === "6 Months"
                      ? reportTrend.slice(-6)
                      : reportTrend
                }
              >
                <defs>
                  <linearGradient id="reportColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#edf0f5"
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="reports"
                  name="Current year"
                  stroke="#3B82F6"
                  strokeWidth={2.5}
                  fill="url(#reportColor)"
                />

                <Area
                  type="monotone"
                  dataKey="previous"
                  name="Previous year"
                  stroke="#A78BFA"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  fill="transparent"
                />

                <Legend wrapperStyle={{ fontSize: "11px" }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* REPORT DISTRIBUTION */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">

          <SectionHeader
            title="Report Distribution"
            description="Reports grouped by category."
          />

          <div className="h-[230px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  stroke="none"
                >
                  {categoryData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>

                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {categoryData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-xs text-gray-600">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ background: item.color }}
                  />
                  {item.name}
                </span>

                <span className="text-xs font-bold text-gray-800">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REPORT CATEGORIES */}
      <section className="mb-8">
        <SectionHeader
          title="Report Categories"
          description="Choose a reporting module to access its available reports."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {reportTypes.map((report) => {
            const Icon = report.icon;

            return (
              <button
                key={report.title}
                onClick={() => handleGenerate(report.title)}
                className="group flex flex-col items-start rounded-xl border border-gray-200 bg-white p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/40"
              >
                <div className="flex w-full items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${report.color}`}>
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-gray-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600"
                  />
                </div>

                <h3 className="mt-4 text-sm font-bold text-gray-900">
                  {report.title}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-5 text-gray-400">
                  {report.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-[10px] font-semibold text-blue-600">
                  <FileText size={13} />
                  {report.count}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* RECENT REPORTS */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">

        <div className="flex flex-col justify-between gap-4 border-b border-gray-100 p-5 lg:flex-row lg:items-center">

          <div>
            <h2 className="text-sm font-bold text-gray-900">
              Recent Generated Reports
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Browse and manage previously generated reports.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">

            <div className="relative">
              <Search
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search reports..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-3 text-xs outline-none focus:border-blue-400 sm:w-48"
              />
            </div>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="h-9 rounded-lg border border-gray-200 bg-gray-50 px-3 text-xs outline-none"
            >
              <option value="All">All Categories</option>
              <option>Academic</option>
              <option>Attendance</option>
              <option>Financial</option>
              <option>Students</option>
              <option>Teachers</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">

            <thead>
              <tr className="bg-gray-50 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                <th className="px-5 py-4">Report</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Generated Date</th>
                <th className="px-5 py-4">Format</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredReports.map((report) => {
                const Icon = report.icon;

                return (
                  <tr
                    key={report.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${report.color}`}>
                          <Icon size={17} />
                        </div>

                        <div>
                          <p className="whitespace-nowrap text-xs font-semibold text-gray-800">
                            {report.name}
                          </p>
                          <p className="mt-1 text-[10px] text-gray-400">
                            {report.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-xs text-gray-500">
                      {report.category}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-xs text-gray-500">
                      {report.date}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-600">
                        {report.format}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <ReportStatus status={report.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-1">
                        <button
                          title="View report"
                          onClick={() => console.log("View", report.id)}
                          className="rounded-lg p-2 text-gray-400 transition hover:bg-blue-50 hover:text-blue-600"
                        >
                          <Eye size={16} />
                        </button>

                        <button
                          title="Download report"
                          disabled={report.status !== "Completed"}
                          onClick={() => handleExport(report)}
                          className="rounded-lg p-2 text-gray-400 transition hover:bg-green-50 hover:text-green-600 disabled:cursor-not-allowed disabled:opacity-30"
                        >
                          <Download size={16} />
                        </button>

                        <button
                          title="More options"
                          className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredReports.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-xs text-gray-400">
                    No reports found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-5 py-4">
          <p className="text-[11px] text-gray-400">
            Showing {filteredReports.length} of {recentReports.length} reports
          </p>

          <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">
            View all reports →
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 py-5">
        <p className="text-[11px] text-gray-400">
          © {currentYear} SARMS. All rights reserved.
        </p>

        <span className="flex items-center gap-2 text-[11px] text-gray-400">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Reporting services operational
        </span>
      </footer>

    </div>
  );
}

export default Reports;
