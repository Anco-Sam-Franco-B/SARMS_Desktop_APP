
import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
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
  BrainCircuit,
  Sparkles,
  Users,
  GraduationCap,
  ClipboardCheck,
  AlertTriangle,
  ShieldCheck,
  Activity,
  Search,
  Download,
  RefreshCw,
  ChevronDown,
  ArrowUpRight,
  ArrowDownRight,
  Lightbulb,
  Target,
  BookOpen,
  ChartNoAxesCombined,
  Clock,
  CheckCircle2,
  X,
  Filter,
  Eye,
  Zap,
  CircleAlert,
  FileText,
} from "lucide-react";

// ----------------------------------------------------
// DEMONSTRATION DATA
// Replace these datasets with API responses.
// ----------------------------------------------------

const performanceTrend = [
  { month: "Jan", average: 62, passRate: 71 },
  { month: "Feb", average: 65, passRate: 74 },
  { month: "Mar", average: 63, passRate: 73 },
  { month: "Apr", average: 68, passRate: 78 },
  { month: "May", average: 70, passRate: 81 },
  { month: "Jun", average: 67, passRate: 79 },
  { month: "Jul", average: 72, passRate: 84 },
  { month: "Aug", average: 75, passRate: 86 },
  { month: "Sep", average: 73, passRate: 85 },
  { month: "Oct", average: 78, passRate: 89 },
  { month: "Nov", average: 81, passRate: 92 },
];

const attendanceTrend = [
  { month: "Jan", attendance: 94, absent: 6 },
  { month: "Feb", attendance: 92, absent: 8 },
  { month: "Mar", attendance: 95, absent: 5 },
  { month: "Apr", attendance: 91, absent: 9 },
  { month: "May", attendance: 93, absent: 7 },
  { month: "Jun", attendance: 89, absent: 11 },
  { month: "Jul", attendance: 94, absent: 6 },
  { month: "Aug", attendance: 96, absent: 4 },
  { month: "Sep", attendance: 93, absent: 7 },
  { month: "Oct", attendance: 95, absent: 5 },
  { month: "Nov", attendance: 97, absent: 3 },
];

const gradeDistribution = [
  { name: "A", value: 210, color: "#2563eb" },
  { name: "B", value: 340, color: "#0d9488" },
  { name: "C", value: 390, color: "#8b5cf6" },
  { name: "D", value: 190, color: "#f59e0b" },
  { name: "F", value: 120, color: "#ef4444" },
];

const subjectPerformance = [
  { subject: "Mathematics", average: 78, passRate: 89 },
  { subject: "English", average: 82, passRate: 93 },
  { subject: "Physics", average: 68, passRate: 76 },
  { subject: "Chemistry", average: 73, passRate: 82 },
  { subject: "Biology", average: 85, passRate: 95 },
  { subject: "Geography", average: 76, passRate: 87 },
  { subject: "History", average: 80, passRate: 91 },
];

const classPerformance = [
  { className: "S1", average: 74, attendance: 95 },
  { className: "S2", average: 78, attendance: 93 },
  { className: "S3", average: 69, attendance: 89 },
  { className: "S4", average: 82, attendance: 96 },
  { className: "S5", average: 85, attendance: 94 },
  { className: "S6", average: 88, attendance: 97 },
];

const initialRiskStudents = [
  {
    id: 1,
    name: "Jean Claude",
    admissionNo: "SARMS-001",
    className: "S3 A",
    attendance: 58,
    average: 39,
    previousAverage: 55,
    risk: "High",
    riskScore: 92,
    reasons: ["Low attendance", "Declining marks", "Failed assessments"],
  },
  {
    id: 2,
    name: "Grace Uwase",
    admissionNo: "SARMS-002",
    className: "S2 B",
    attendance: 68,
    average: 46,
    previousAverage: 51,
    risk: "High",
    riskScore: 85,
    reasons: ["Low attendance", "Weak academic performance"],
  },
  {
    id: 3,
    name: "Patrick Niyonzima",
    admissionNo: "SARMS-003",
    className: "S4 A",
    attendance: 76,
    average: 54,
    previousAverage: 61,
    risk: "Medium",
    riskScore: 63,
    reasons: ["Declining marks", "Irregular attendance"],
  },
  {
    id: 4,
    name: "Alice Mukamana",
    admissionNo: "SARMS-004",
    className: "S5 A",
    attendance: 82,
    average: 62,
    previousAverage: 65,
    risk: "Medium",
    riskScore: 51,
    reasons: ["Academic performance decline"],
  },
  {
    id: 5,
    name: "David Habimana",
    admissionNo: "SARMS-005",
    className: "S3 B",
    attendance: 96,
    average: 88,
    previousAverage: 82,
    risk: "Low",
    riskScore: 12,
    reasons: ["No major warning signs"],
  },
  {
    id: 6,
    name: "Diane Ingabire",
    admissionNo: "SARMS-006",
    className: "S6 A",
    attendance: 94,
    average: 91,
    previousAverage: 89,
    risk: "Low",
    riskScore: 8,
    reasons: ["Strong academic progress"],
  },
  {
    id: 7,
    name: "Eric Mugisha",
    admissionNo: "SARMS-007",
    className: "S4 B",
    attendance: 71,
    average: 49,
    previousAverage: 52,
    risk: "High",
    riskScore: 81,
    reasons: ["Low attendance", "Weak examination results"],
  },
  {
    id: 8,
    name: "Olivia Uwera",
    admissionNo: "SARMS-008",
    className: "S5 B",
    attendance: 88,
    average: 73,
    previousAverage: 69,
    risk: "Low",
    riskScore: 24,
    reasons: ["Improving academic performance"],
  },
];

const initialInsights = [
  {
    id: 1,
    type: "warning",
    title: "Mathematics performance needs attention",
    description:
      "The Mathematics average is below the overall school average. Review assessment results and identify difficult topics.",
    category: "Academic Performance",
    priority: "High",
    recommendation:
      "Arrange targeted Mathematics revision sessions and review assessment questions.",
  },
  {
    id: 2,
    type: "danger",
    title: "Students with attendance concerns",
    description:
      "Several students have attendance below the suggested monitoring threshold of 75%.",
    category: "Attendance",
    priority: "High",
    recommendation:
      "Contact guardians, review absence records and create individual attendance follow-up plans.",
  },
  {
    id: 3,
    type: "success",
    title: "Senior classes show strong performance",
    description:
      "S5 and S6 demonstrate stronger average marks than the other class levels in this sample.",
    category: "Class Performance",
    priority: "Low",
    recommendation:
      "Identify effective teaching and revision practices that can be shared across classes.",
  },
  {
    id: 4,
    type: "info",
    title: "Overall performance is improving",
    description:
      "The sample monthly performance trend shows improvement over the reporting period.",
    category: "Academic Trends",
    priority: "Medium",
    recommendation:
      "Continue monitoring subject-level progress and compare results across terms.",
  },
];

const riskStyles = {
  High: "border-rose-200 bg-rose-50 text-rose-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Low: "border-emerald-200 bg-emerald-50 text-emerald-700",
};

const insightStyles = {
  danger: {
    icon: AlertTriangle,
    iconColor: "text-rose-600",
    bg: "bg-rose-50",
    border: "border-rose-100",
  },
  warning: {
    icon: CircleAlert,
    iconColor: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
  },
  success: {
    icon: CheckCircle2,
    iconColor: "text-emerald-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
  },
  info: {
    icon: Lightbulb,
    iconColor: "text-blue-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
  },
};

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
  trend = "up",
}) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
    rose: "bg-rose-50 text-rose-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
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

      <div className="mt-4 flex items-center gap-2">
        {change && (
          <span
            className={`inline-flex items-center gap-1 text-xs font-bold ${
              trend === "up" ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {trend === "up" ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            {change}
          </span>
        )}
        <span className="text-xs text-slate-500">{description}</span>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children, action }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}

function SectionTitle({ title, description, icon: Icon }) {
  return (
    <div className="flex items-center gap-3">
      {Icon && (
        <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
          <Icon size={19} />
        </div>
      )}
      <div>
        <h2 className="font-bold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        )}
      </div>
    </div>
  );
}

function RiskBadge({ risk }) {
  return (
    <span
      className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${riskStyles[risk]}`}
    >
      {risk} Risk
    </span>
  );
}

function RiskProgress({ score }) {
  const color =
    score >= 75
      ? "bg-rose-500"
      : score >= 45
      ? "bg-amber-500"
      : "bg-emerald-500";

  return (
    <div className="flex items-center gap-2">
      <div className="h-2 w-20 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${color}`}
          style={{ width: `${score}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-slate-700">{score}%</span>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-slate-500">
        {label}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-lg border border-slate-300 bg-white px-3 py-2.5 pr-9 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={15}
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
      </div>
    </div>
  );
}

// ----------------------------------------------------
// MAIN PAGE
// ----------------------------------------------------

export default function AIAnalytics() {
  const [activeTab, setActiveTab] = useState("overview");
  const [academicYear, setAcademicYear] = useState("2026");
  const [term, setTerm] = useState("Term II");
  const [classFilter, setClassFilter] = useState("All");
  const [period, setPeriod] = useState("Yearly");
  const [riskFilter, setRiskFilter] = useState("All");
  const [riskSearch, setRiskSearch] = useState("");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [insights, setInsights] = useState(initialInsights);
  const [toast, setToast] = useState("");
  const [lastAnalysis, setLastAnalysis] = useState("Today, 07:30 AM");
  const [generating, setGenerating] = useState(false);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const riskStudents = useMemo(() => {
    return initialRiskStudents.filter((student) => {
      const matchesRisk =
        riskFilter === "All" || student.risk === riskFilter;

      const matchesClass =
        classFilter === "All" || student.className.startsWith(classFilter);

      const matchesSearch =
        `${student.name} ${student.admissionNo} ${student.className}`
          .toLowerCase()
          .includes(riskSearch.toLowerCase());

      return matchesRisk && matchesClass && matchesSearch;
    });
  }, [riskFilter, classFilter, riskSearch]);

  const highRiskCount = initialRiskStudents.filter(
    (student) => student.risk === "High"
  ).length;

  const mediumRiskCount = initialRiskStudents.filter(
    (student) => student.risk === "Medium"
  ).length;

  const lowRiskCount = initialRiskStudents.filter(
    (student) => student.risk === "Low"
  ).length;

  const averageRisk =
    Math.round(
      initialRiskStudents.reduce((sum, student) => sum + student.riskScore, 0) /
        initialRiskStudents.length
    );

  const filteredClassPerformance =
    classFilter === "All"
      ? classPerformance
      : classPerformance.filter(
          (item) => item.className === classFilter
        );

  const runAnalysis = () => {
    setGenerating(true);

    // Demonstration only. Replace with a real backend AI analysis request.
    window.setTimeout(() => {
      setLastAnalysis(
        new Date().toLocaleString("en-GB", {
          dateStyle: "medium",
          timeStyle: "short",
        })
      );

      setGenerating(false);
      notify("Demo analysis refreshed successfully.");
    }, 1000);
  };

  const exportRiskReport = () => {
    const headers = [
      "Admission Number",
      "Student",
      "Class",
      "Attendance",
      "Average Marks",
      "Risk Level",
      "Risk Score",
      "Risk Reasons",
    ];

    const rows = riskStudents.map((student) => [
      student.admissionNo,
      student.name,
      student.className,
      student.attendance,
      student.average,
      student.risk,
      student.riskScore,
      student.reasons.join("; "),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sarms-student-risk-analysis.csv";
    link.click();

    URL.revokeObjectURL(url);
    notify("Risk report exported successfully.");
  };

  const dismissInsight = (id) => {
    setInsights((previous) =>
      previous.filter((insight) => insight.id !== id)
    );
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: ChartNoAxesCombined },
    { id: "performance", label: "Performance", icon: GraduationCap },
    { id: "risk", label: "Student Risk", icon: ShieldCheck },
    { id: "insights", label: "AI Insights", icon: Sparkles },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* HEADER */}
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <BrainCircuit size={17} className="text-blue-600" />
              <span>Smart School Management</span>
              <span>/</span>
              <span className="font-semibold text-blue-600">
                AI & Analytics
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              AI & School Analytics
            </h1>

            <p className="mt-1 max-w-2xl text-sm text-slate-500">
              Monitor academic performance, discover trends, identify
              at-risk students and support data-driven school decisions.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <FileText size={17} />
              Print Report
            </button>

            <button
              onClick={runAnalysis}
              disabled={generating}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60"
            >
              <RefreshCw
                size={17}
                className={generating ? "animate-spin" : ""}
              />
              {generating ? "Analyzing..." : "Run Analysis"}
            </button>
          </div>
        </div>

        {/* AI STATUS */}
        <div className="overflow-hidden rounded-xl border border-blue-100 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 bg-gradient-to-r from-blue-50 via-white to-violet-50 p-5 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <div className="rounded-xl bg-blue-600 p-3 text-white shadow-sm">
                <BrainCircuit size={25} />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-bold text-slate-900">
                    SARMS Intelligence Engine
                  </h2>
                  <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-amber-700">
                    Demo Mode
                  </span>
                </div>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                  Analytical dashboard with sample performance indicators,
                  risk classifications and suggested interventions.
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Activity size={14} className="text-blue-600" />
                    Analytics interface available
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    Last refresh: {lastAnalysis}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-amber-200 bg-white/80 px-3 py-2.5 text-xs text-amber-800">
              <AlertTriangle size={16} />
              <span>Live AI service not connected</span>
            </div>
          </div>
        </div>

        {/* FILTERS */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Filter size={16} className="text-slate-500" />
            <h3 className="text-sm font-bold text-slate-800">
              Analytics Filters
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <FilterSelect
              label="Academic Year"
              value={academicYear}
              onChange={setAcademicYear}
              options={[
                { label: "2026", value: "2026" },
                { label: "2025", value: "2025" },
                { label: "2024", value: "2024" },
              ]}
            />

            <FilterSelect
              label="Academic Term"
              value={term}
              onChange={setTerm}
              options={[
                { label: "All Terms", value: "All Terms" },
                { label: "Term I", value: "Term I" },
                { label: "Term II", value: "Term II" },
                { label: "Term III", value: "Term III" },
              ]}
            />

            <FilterSelect
              label="Class Level"
              value={classFilter}
              onChange={setClassFilter}
              options={[
                { label: "All Classes", value: "All" },
                ...["S1", "S2", "S3", "S4", "S5", "S6"].map((item) => ({
                  label: item,
                  value: item,
                })),
              ]}
            />

            <FilterSelect
              label="Analysis Period"
              value={period}
              onChange={setPeriod}
              options={[
                { label: "Monthly", value: "Monthly" },
                { label: "Termly", value: "Termly" },
                { label: "Yearly", value: "Yearly" },
              ]}
            />
          </div>
        </div>

        {/* TABS */}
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
            OVERVIEW TAB
        ========================================== */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="Total Students"
                value="1,250"
                change="+4.8%"
                description="vs previous academic year"
                icon={Users}
                color="blue"
              />

              <StatCard
                title="Academic Average"
                value="81.4%"
                change="+5.2%"
                description="vs previous term"
                icon={GraduationCap}
                color="emerald"
              />

              <StatCard
                title="Attendance Rate"
                value="94.2%"
                change="+2.1%"
                description="school-wide average"
                icon={ClipboardCheck}
                color="violet"
              />

              <StatCard
                title="High-Risk Students"
                value={highRiskCount}
                change="Needs review"
                description="in this demonstration dataset"
                icon={AlertTriangle}
                color="rose"
                trend="down"
              />
            </div>

            {/* Trend charts */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="xl:col-span-2">
                <ChartCard
                  title="Academic Performance Trends"
                  subtitle="Monthly average marks and pass rate"
                  action={
                    <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      {period}
                    </span>
                  }
                >
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={performanceTrend}>
                        <defs>
                          <linearGradient
                            id="averageGradient"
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
                          tick={{ fill: "#64748b", fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[0, 100]}
                          tick={{ fill: "#64748b", fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip />
                        <Legend />
                        <Area
                          type="monotone"
                          dataKey="average"
                          name="Average Marks"
                          stroke="#2563eb"
                          strokeWidth={3}
                          fill="url(#averageGradient)"
                        />
                        <Line
                          type="monotone"
                          dataKey="passRate"
                          name="Pass Rate"
                          stroke="#0d9488"
                          strokeWidth={2.5}
                          dot={{ r: 3 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
              </div>

              <ChartCard
                title="Grade Distribution"
                subtitle="Distribution of student grades"
              >
                <div className="h-[230px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={gradeDistribution}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={65}
                        outerRadius={90}
                        paddingAngle={3}
                      >
                        {gradeDistribution.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={entry.color}
                            stroke="none"
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {gradeDistribution.map((grade) => (
                    <div
                      key={grade.name}
                      className="flex items-center justify-between text-xs"
                    >
                      <span className="flex items-center gap-2 text-slate-600">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: grade.color }}
                        />
                        Grade {grade.name}
                      </span>
                      <span className="font-bold text-slate-800">
                        {grade.value}
                      </span>
                    </div>
                  ))}
                </div>
              </ChartCard>
            </div>

            {/* Attendance and class */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
              <ChartCard
                title="Attendance Analytics"
                subtitle="Monthly attendance and absenteeism"
              >
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={attendanceTrend}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <XAxis
                        dataKey="month"
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="attendance"
                        name="Attendance"
                        stroke="#0d9488"
                        fill="#0d9488"
                        fillOpacity={0.12}
                        strokeWidth={3}
                      />
                      <Area
                        type="monotone"
                        dataKey="absent"
                        name="Absence"
                        stroke="#f59e0b"
                        fill="#f59e0b"
                        fillOpacity={0.08}
                        strokeWidth={2}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>

              <ChartCard
                title="Class Performance Comparison"
                subtitle="Average marks across class levels"
              >
                <div className="h-[280px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={filteredClassPerformance}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        vertical={false}
                        stroke="#e2e8f0"
                      />
                      <XAxis
                        dataKey="className"
                        tick={{ fill: "#64748b", fontSize: 12 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fill: "#64748b", fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="average"
                        name="Average Marks"
                        fill="#2563eb"
                        radius={[5, 5, 0, 0]}
                        barSize={28}
                      />
                      <Bar
                        dataKey="attendance"
                        name="Attendance"
                        fill="#14b8a6"
                        radius={[5, 5, 0, 0]}
                        barSize={28}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </ChartCard>
            </div>

            {/* Quick insights */}
            <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
              <div className="space-y-4 xl:col-span-2">
                <SectionTitle
                  title="Priority AI Insights"
                  description="Areas that may require school management attention"
                  icon={Sparkles}
                />

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {insights.slice(0, 4).map((insight) => {
                    const style = insightStyles[insight.type];
                    const Icon = style.icon;

                    return (
                      <div
                        key={insight.id}
                        className={`rounded-xl border p-4 ${style.border} bg-white`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`rounded-lg p-2 ${style.bg}`}>
                            <Icon size={19} className={style.iconColor} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-slate-800">
                              {insight.title}
                            </p>
                            <p className="mt-2 text-xs leading-5 text-slate-500">
                              {insight.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <SectionTitle
                  title="Student Risk Overview"
                  description="Sample risk classification"
                  icon={ShieldCheck}
                />

                <div className="mt-5 space-y-5">
                  {[
                    { label: "High Risk", count: highRiskCount, color: "bg-rose-500" },
                    { label: "Medium Risk", count: mediumRiskCount, color: "bg-amber-500" },
                    { label: "Low Risk", count: lowRiskCount, color: "bg-emerald-500" },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-slate-600">{item.label}</span>
                        <span className="font-bold text-slate-800">
                          {item.count}
                        </span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className={`h-full rounded-full ${item.color}`}
                          style={{
                            width: `${
                              (item.count / initialRiskStudents.length) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => setActiveTab("risk")}
                  className="mt-6 w-full rounded-lg border border-blue-200 bg-blue-50 py-2.5 text-sm font-semibold text-blue-700 hover:bg-blue-100"
                >
                  View Risk Analysis
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            PERFORMANCE TAB
        ========================================== */}
        {activeTab === "performance" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard
                title="School Average"
                value="81.4%"
                change="+5.2%"
                description="compared with previous term"
                icon={GraduationCap}
                color="blue"
              />
              <StatCard
                title="Pass Rate"
                value="92.0%"
                change="+3.4%"
                description="students meeting pass criteria"
                icon={Target}
                color="emerald"
              />
              <StatCard
                title="Subjects Monitored"
                value="9"
                description="sample subject dataset"
                icon={BookOpen}
                color="violet"
              />
            </div>

            <ChartCard
              title="Subject Performance Analysis"
              subtitle="Compare average marks and pass rate by subject"
            >
              <div className="h-[380px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={subjectPerformance}
                    layout="vertical"
                    margin={{ left: 25, right: 20 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#e2e8f0"
                    />
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      tick={{ fill: "#64748b", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="subject"
                      width={100}
                      tick={{ fill: "#475569", fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip />
                    <Legend />
                    <Bar
                      dataKey="average"
                      name="Average Marks"
                      fill="#2563eb"
                      radius={[0, 5, 5, 0]}
                      barSize={15}
                    />
                    <Bar
                      dataKey="passRate"
                      name="Pass Rate"
                      fill="#14b8a6"
                      radius={[0, 5, 5, 0]}
                      barSize={15}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </ChartCard>

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 p-5">
                <h3 className="font-bold text-slate-900">
                  Subject Performance Report
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Identify subjects that may need additional academic support.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Subject</th>
                      <th className="px-5 py-4">Average Marks</th>
                      <th className="px-5 py-4">Pass Rate</th>
                      <th className="px-5 py-4">Performance</th>
                      <th className="px-5 py-4">Recommendation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {subjectPerformance.map((subject) => (
                      <tr key={subject.subject} className="hover:bg-slate-50">
                        <td className="px-5 py-4 font-semibold text-slate-800">
                          {subject.subject}
                        </td>
                        <td className="px-5 py-4 font-semibold text-slate-700">
                          {subject.average}%
                        </td>
                        <td className="px-5 py-4 text-slate-600">
                          {subject.passRate}%
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                              subject.average >= 80
                                ? "bg-emerald-50 text-emerald-700"
                                : subject.average >= 70
                                ? "bg-blue-50 text-blue-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {subject.average >= 80
                              ? "Strong"
                              : subject.average >= 70
                              ? "Moderate"
                              : "Needs Attention"}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-slate-500">
                          {subject.average < 70
                            ? "Review teaching and assessment results"
                            : "Continue monitoring progress"}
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
            STUDENT RISK TAB
        ========================================== */}
        {activeTab === "risk" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <StatCard
                title="High Risk"
                value={highRiskCount}
                description="Requires priority review"
                icon={AlertTriangle}
                color="rose"
              />
              <StatCard
                title="Medium Risk"
                value={mediumRiskCount}
                description="Requires monitoring"
                icon={Activity}
                color="amber"
              />
              <StatCard
                title="Low Risk"
                value={lowRiskCount}
                description="No major warning signs"
                icon={ShieldCheck}
                color="emerald"
              />
              <StatCard
                title="Average Risk Score"
                value={`${averageRisk}%`}
                description="Across sample student records"
                icon={Target}
                color="violet"
              />
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle
                  size={20}
                  className="mt-0.5 shrink-0 text-amber-600"
                />
                <div>
                  <h3 className="text-sm font-bold text-amber-900">
                    Student risk scores are indicators, not decisions
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-amber-800">
                    These sample scores are illustrative. A real risk model
                    needs validated historical data, documented thresholds,
                    fairness testing and human review. Never use an automated
                    score alone to punish, exclude or make high-impact decisions
                    about a student.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
                <div>
                  <h3 className="font-bold text-slate-900">
                    Student Risk Assessment
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Review attendance, academic trends and warning indicators.
                  </p>
                </div>

                <button
                  onClick={exportRiskReport}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download size={16} />
                  Export Risk Report
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-2">
                <div className="relative">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={riskSearch}
                    onChange={(e) => setRiskSearch(e.target.value)}
                    placeholder="Search student..."
                    className="w-full rounded-lg border border-slate-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <select
                  value={riskFilter}
                  onChange={(e) => setRiskFilter(e.target.value)}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="All">All risk levels</option>
                  <option value="High">High risk</option>
                  <option value="Medium">Medium risk</option>
                  <option value="Low">Low risk</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[950px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Student</th>
                      <th className="px-5 py-4">Class</th>
                      <th className="px-5 py-4">Attendance</th>
                      <th className="px-5 py-4">Average</th>
                      <th className="px-5 py-4">Risk Score</th>
                      <th className="px-5 py-4">Risk Level</th>
                      <th className="px-5 py-4 text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {riskStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                              {student.name
                                .split(" ")
                                .map((part) => part[0])
                                .slice(0, 2)
                                .join("")}
                            </div>
                            <div>
                              <p className="font-semibold text-slate-800">
                                {student.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {student.admissionNo}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {student.className}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={
                              student.attendance < 75
                                ? "font-bold text-rose-600"
                                : "text-slate-700"
                            }
                          >
                            {student.attendance}%
                          </span>
                        </td>

                        <td className="px-5 py-4 font-semibold text-slate-700">
                          {student.average}%
                        </td>

                        <td className="px-5 py-4">
                          <RiskProgress score={student.riskScore} />
                        </td>

                        <td className="px-5 py-4">
                          <RiskBadge risk={student.risk} />
                        </td>

                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => setSelectedStudent(student)}
                            className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
                          >
                            <Eye size={15} />
                            Review
                          </button>
                        </td>
                      </tr>
                    ))}

                    {riskStudents.length === 0 && (
                      <tr>
                        <td colSpan="7" className="px-5 py-12 text-center">
                          <Users
                            size={30}
                            className="mx-auto mb-2 text-slate-300"
                          />
                          <p className="font-semibold text-slate-700">
                            No matching students
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Try another search or risk filter.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-500">
                Showing {riskStudents.length} of {initialRiskStudents.length} sample students
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            AI INSIGHTS TAB
        ========================================== */}
        {activeTab === "insights" && (
          <div className="space-y-6">
            <div className="rounded-xl border border-blue-100 bg-gradient-to-r from-blue-50 to-violet-50 p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                    <Sparkles size={24} />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900">
                      School Intelligence Insights
                    </h2>
                    <p className="mt-1 max-w-xl text-sm leading-6 text-slate-600">
                      Review suggested actions based on the displayed sample
                      academic, attendance and student-risk indicators.
                    </p>
                  </div>
                </div>

                <button
                  onClick={runAnalysis}
                  disabled={generating}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                >
                  <Zap size={16} />
                  Refresh Insights
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <StatCard
                title="Total Insights"
                value={insights.length}
                description="Currently displayed"
                icon={Lightbulb}
                color="blue"
              />
              <StatCard
                title="High Priority"
                value={insights.filter((item) => item.priority === "High").length}
                description="Suggested for review"
                icon={AlertTriangle}
                color="rose"
              />
              <StatCard
                title="Categories"
                value={new Set(insights.map((item) => item.category)).size}
                description="Areas of school analysis"
                icon={ChartNoAxesCombined}
                color="violet"
              />
            </div>

            <div className="space-y-4">
              {insights.map((insight) => {
                const style = insightStyles[insight.type];
                const Icon = style.icon;

                return (
                  <div
                    key={insight.id}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row">
                      <div className="flex items-start gap-3">
                        <div className={`rounded-xl p-3 ${style.bg}`}>
                          <Icon size={21} className={style.iconColor} />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-bold text-slate-900">
                              {insight.title}
                            </h3>

                            <span
                              className={`rounded-full px-2 py-1 text-[10px] font-bold uppercase ${
                                insight.priority === "High"
                                  ? "bg-rose-50 text-rose-700"
                                  : insight.priority === "Medium"
                                  ? "bg-amber-50 text-amber-700"
                                  : "bg-emerald-50 text-emerald-700"
                              }`}
                            >
                              {insight.priority} Priority
                            </span>
                          </div>

                          <p className="mt-2 text-sm leading-6 text-slate-500">
                            {insight.description}
                          </p>

                          <p className="mt-2 text-xs font-medium text-blue-600">
                            {insight.category}
                          </p>
                        </div>
                      </div>

                      <button
                        onClick={() => dismissInsight(insight.id)}
                        title="Dismiss insight"
                        className="self-start rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      >
                        <X size={17} />
                      </button>
                    </div>

                    <div className="mt-4 rounded-lg border border-blue-100 bg-blue-50/60 p-4">
                      <div className="flex items-start gap-2">
                        <Lightbulb
                          size={17}
                          className="mt-0.5 shrink-0 text-blue-600"
                        />
                        <div>
                          <p className="text-xs font-bold text-blue-900">
                            Suggested Intervention
                          </p>
                          <p className="mt-1 text-sm leading-5 text-blue-800">
                            {insight.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {insights.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white py-14 text-center">
                  <CheckCircle2
                    size={34}
                    className="mx-auto mb-3 text-emerald-500"
                  />
                  <p className="font-semibold text-slate-800">
                    No displayed insights
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Refresh the demonstration analysis to update the dashboard timestamp.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* FOOTER */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 sm:flex-row">
          <p>SARMS · AI & School Analytics</p>
          <p>
            Academic Year {academicYear} · {term}
          </p>
        </div>
      </div>

      {/* STUDENT REVIEW MODAL */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-bold text-slate-900">
                  Student Risk Review
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Sample student monitoring record
                </p>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                  {selectedStudent.name
                    .split(" ")
                    .map((part) => part[0])
                    .slice(0, 2)
                    .join("")}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900">
                    {selectedStudent.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedStudent.admissionNo} · {selectedStudent.className}
                  </p>
                  <div className="mt-2">
                    <RiskBadge risk={selectedStudent.risk} />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Attendance</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {selectedStudent.attendance}%
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Current Average</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {selectedStudent.average}%
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Previous Average</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {selectedStudent.previousAverage}%
                  </p>
                </div>

                <div className="rounded-lg border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">Risk Score</p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {selectedStudent.riskScore}%
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-3 text-sm font-bold text-slate-800">
                  Identified Indicators
                </h4>

                <div className="space-y-2">
                  {selectedStudent.reasons.map((reason) => (
                    <div
                      key={reason}
                      className="flex items-center gap-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-800"
                    >
                      <AlertTriangle size={16} />
                      {reason}
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-blue-100 bg-blue-50 p-4">
                <h4 className="flex items-center gap-2 text-sm font-bold text-blue-900">
                  <Lightbulb size={17} />
                  Suggested Follow-up
                </h4>
                <p className="mt-2 text-sm leading-6 text-blue-800">
                  Review this student's attendance and assessment history,
                  discuss the situation with the class teacher, and consider
                  contacting the guardian where appropriate. Confirm the
                  underlying records before taking action.
                </p>
              </div>

              <div className="flex justify-end border-t border-slate-100 pt-4">
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  Close Review
                </button>
              </div>
            </div>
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
