
import React, { useState } from "react";
import {
  Users,
  GraduationCap,
  School,
  BookOpen,
  UserPlus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  CalendarDays,
  Clock,
  ClipboardCheck,
  TrendingUp,
  Activity,
  Bell,
  Search,
  Download,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  FileText,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useAuth } from "../context/useAuth";

// ==========================================
// SAMPLE ANALYTICS DATA
// Replace with backend API responses later.
// ==========================================

const enrollmentData = [
  { month: "Jan", students: 850, previous: 780 },
  { month: "Feb", students: 920, previous: 820 },
  { month: "Mar", students: 880, previous: 850 },
  { month: "Apr", students: 1050, previous: 900 },
  { month: "May", students: 1120, previous: 950 },
  { month: "Jun", students: 1080, previous: 980 },
  { month: "Jul", students: 1250, previous: 1020 },
  { month: "Aug", students: 1320, previous: 1100 },
  { month: "Sep", students: 1280, previous: 1150 },
  { month: "Oct", students: 1450, previous: 1200 },
  { month: "Nov", students: 1520, previous: 1250 },
  { month: "Dec", students: 1600, previous: 1300 },
];

const attendanceData = [
  { day: "Mon", present: 92, absent: 8 },
  { day: "Tue", present: 96, absent: 4 },
  { day: "Wed", present: 89, absent: 11 },
  { day: "Thu", present: 94, absent: 6 },
  { day: "Fri", present: 97, absent: 3 },
];

const performanceData = [
  { grade: "A", students: 180 },
  { grade: "B", students: 320 },
  { grade: "C", students: 250 },
  { grade: "D", students: 110 },
  { grade: "E", students: 45 },
];

const genderData = [
  { name: "Male", value: 680 },
  { name: "Female", value: 570 },
];

const genderColors = ["#3B82F6", "#A78BFA"];

const students = [
  {
    name: "Jean Claude",
    id: "STD-2026-001",
    class: "Senior 3 A",
    gender: "Male",
    status: "Active",
    initials: "JC",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Marie Claire",
    id: "STD-2026-002",
    class: "Senior 2 B",
    gender: "Female",
    status: "Active",
    initials: "MC",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Eric Patrick",
    id: "STD-2026-003",
    class: "Senior 1 A",
    gender: "Male",
    status: "Pending",
    initials: "EP",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Alice Uwase",
    id: "STD-2026-004",
    class: "Senior 3 B",
    gender: "Female",
    status: "Active",
    initials: "AU",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "David Emmanuel",
    id: "STD-2026-005",
    class: "Senior 2 A",
    gender: "Male",
    status: "Active",
    initials: "DE",
    color: "bg-green-100 text-green-700",
  },
];

const events = [
  {
    title: "Mid-Term Examinations",
    date: "12 Nov, 2026",
    time: "08:00 AM",
    color: "bg-blue-500",
  },
  {
    title: "Parents Meeting",
    date: "15 Nov, 2026",
    time: "10:00 AM",
    color: "bg-purple-500",
  },
  {
    title: "Academic Assessment",
    date: "20 Nov, 2026",
    time: "09:00 AM",
    color: "bg-orange-500",
  },
];

const activities = [
  {
    title: "New student registered",
    description: "Jean Claude was registered.",
    time: "10 minutes ago",
    icon: UserPlus,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Attendance submitted",
    description: "Senior 3 A attendance completed.",
    time: "35 minutes ago",
    icon: ClipboardCheck,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "Results published",
    description: "Term examination results published.",
    time: "1 hour ago",
    icon: FileText,
    color: "bg-purple-100 text-purple-600",
  },
];

// ==========================================
// REUSABLE COMPONENTS
// ==========================================

function StatCard({
  title,
  value,
  change,
  positive = true,
  icon: Icon,
  color,
  description,
}) {


  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-200/50">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${color}`}>
          <Icon size={21} />
        </div>

        <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100">
          <MoreHorizontal size={19} />
        </button>
      </div>

      <div className="mt-5">
        <p className="text-sm font-medium text-gray-500">{title}</p>

        <div className="mt-1 flex items-end justify-between gap-2">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">
            {value}
          </h2>

          <span
            className={`mb-1 flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-semibold ${
              positive
                ? "bg-green-50 text-green-600"
                : "bg-red-50 text-red-600"
            }`}
          >
            {positive ? (
              <ArrowUpRight size={13} />
            ) : (
              <ArrowDownRight size={13} />
            )}
            {change}
          </span>
        </div>

        <p className="mt-2 text-xs text-gray-400">{description}</p>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children, action }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-gray-900">{title}</h3>
          <p className="mt-1 text-xs text-gray-400">{subtitle}</p>
        </div>

        {action}
      </div>

      {children}
    </div>
  );
}

function StatusBadge({ status }) {
  const active = status === "Active";

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
        active
          ? "bg-green-50 text-green-700"
          : "bg-orange-50 text-orange-600"
      }`}
    >
      {status}
    </span>
  );
}

// ==========================================
// MAIN DASHBOARD
// ==========================================

function Dashboard() {
  const [period, setPeriod] = useState("12 Months");

  const currentYear = new Date().getFullYear();

   const { user } = useAuth();
   const role=user?.roles?.map(data=>data.name)


  return (
    <div className="min-h-full w-full bg-[#f8fafc] p-4 text-gray-900 sm:p-6 lg:p-7">

      {/* HEADER */}
      <header className="mb-7 flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-gray-400">
            <span>Workspace</span>
            <span>/</span>
            <span className="font-medium text-gray-600">Dashboard</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            {role.includes("admin")?"Admin Portal":role.includes("teacher")?"Teacher Portal": ""}
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Welcome back! Here's what's happening in your school today.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">

          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Search..."
              className="h-10 w-full rounded-lg border border-gray-200 bg-white pl-9 pr-3 text-xs outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100 sm:w-48"
            />
          </div>

          <button className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-500 transition hover:bg-gray-50">
            <Bell size={17} />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
          </button>

          <button
            onClick={() => window.print()}
            className="flex h-10 items-center gap-2 rounded-lg bg-blue-600 px-4 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Download size={15} />
            Export
          </button>
        </div>
      </header>

      {/* SCHOOL INFORMATION */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-blue-100 bg-blue-50/70 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-600 shadow-sm">
            <School size={21} />
          </div>

          <div>
            <h2 className="text-sm font-bold text-gray-800">
              School Administration
            </h2>
            <p className="mt-0.5 text-[11px] text-gray-500">
              Academic Year {currentYear} · Term II
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-green-700">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Academic Session Active
        </div>
      </div>

      {/* STATISTICS */}
      <section className="mb-7">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-900">
              Key Statistics
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Overall school performance and enrollment.
            </p>
          </div>

          <button className="flex items-center gap-2 text-xs font-medium text-gray-500 hover:text-blue-600">
            View reports <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Students"
            value="1,250"
            change="+12.5%"
            icon={Users}
            color="bg-blue-50 text-blue-600"
            description="Compared to previous academic year"
          />

          <StatCard
            title="Total Teachers"
            value="48"
            change="+4.2%"
            icon={GraduationCap}
            color="bg-purple-50 text-purple-600"
            description="Active teaching staff"
          />

          <StatCard
            title="Total Classes"
            value="24"
            change="+2.0%"
            icon={School}
            color="bg-orange-50 text-orange-600"
            description="Across all academic levels"
          />

          <StatCard
            title="Total Subjects"
            value="36"
            change="+5.5%"
            icon={BookOpen}
            color="bg-green-50 text-green-600"
            description="Registered academic subjects"
          />

        </div>
      </section>

      {/* MAIN ANALYTICS */}
      <section className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* ENROLLMENT ANALYTICS */}
        <div className="xl:col-span-2">
          <ChartCard
            title="Student Enrollment Analytics"
            subtitle="Student enrollment growth over time."
            action={
              <div className="relative">
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value)}
                  className="h-9 appearance-none rounded-lg border border-gray-200 bg-gray-50 py-1 pl-3 pr-8 text-xs font-medium text-gray-600 outline-none focus:border-blue-400"
                >
                  <option>12 Months</option>
                  <option>6 Months</option>
                  <option>3 Months</option>
                </select>
                <ChevronDown
                  size={13}
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-gray-400"
                />
              </div>
            }
          >
            <div className="mb-4 flex flex-wrap items-center gap-5">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  1,250
                </h2>
                <p className="text-[11px] text-gray-400">
                  Current enrollment
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-green-600">
                <TrendingUp size={15} />
                <span className="font-semibold">12.5%</span>
                <span className="text-gray-400">growth</span>
              </div>
            </div>

            <div className="h-[270px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={
                  period === "3 Months"
                    ? enrollmentData.slice(-3)
                    : period === "6 Months"
                      ? enrollmentData.slice(-6)
                      : enrollmentData
                }>
                  <defs>
                    <linearGradient id="studentGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.22} />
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
                    dy={10}
                  />

                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 11 }}
                    width={35}
                  />

                  <Tooltip
                    contentStyle={{
                      border: "1px solid #e5e7eb",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="students"
                    stroke="#3B82F6"
                    strokeWidth={2.5}
                    fill="url(#studentGradient)"
                    activeDot={{ r: 5 }}
                  />

                  <Area
                    type="monotone"
                    dataKey="previous"
                    stroke="#A78BFA"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="transparent"
                    activeDot={{ r: 4 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-5 text-[11px] text-gray-500">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Current year
              </span>

              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-purple-400" />
                Previous year
              </span>
            </div>
          </ChartCard>
        </div>

        {/* GENDER DISTRIBUTION */}
        <ChartCard
          title="Student Demographics"
          subtitle="Gender distribution across the school."
        >
          <div className="flex h-[230px] items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {genderData.map((entry, index) => (
                    <Cell
                      key={entry.name}
                      fill={genderColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute flex flex-col items-center">
              <span className="text-2xl font-bold text-gray-900">
                1,250
              </span>
              <span className="text-[10px] text-gray-400">
                Total students
              </span>
            </div>
          </div>

          <div className="space-y-4">
            {genderData.map((item, index) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-2 text-xs text-gray-600">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: genderColors[index] }}
                    />
                    {item.name}
                  </span>

                  <span className="text-xs font-bold text-gray-800">
                    {item.value} ({((item.value / 1250) * 100).toFixed(1)}%)
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.value / 1250) * 100}%`,
                      backgroundColor: genderColors[index],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </section>

      {/* SECOND ANALYTICS ROW */}
      <section className="mb-7 grid grid-cols-1 gap-5 xl:grid-cols-2">

        {/* ATTENDANCE */}
        <ChartCard
          title="Attendance Overview"
          subtitle="Weekly student attendance percentage."
          action={
            <span className="rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700">
              93.6% Average
            </span>
          }
        >
          <div className="mb-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg bg-green-50 p-3">
              <div className="flex items-center gap-2 text-green-600">
                <CheckCircle2 size={16} />
                <span className="text-xs">Present</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-gray-900">
                1,170
              </h3>
            </div>

            <div className="rounded-lg bg-red-50 p-3">
              <div className="flex items-center gap-2 text-red-500">
                <AlertCircle size={16} />
                <span className="text-xs">Absent</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-gray-900">
                80
              </h3>
            </div>
          </div>

          <div className="h-[190px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData} barSize={25}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#edf0f5"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                />

                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                />

                <Tooltip />

                <Bar
                  dataKey="present"
                  name="Present"
                  fill="#22C55E"
                  radius={[5, 5, 0, 0]}
                />

                <Bar
                  dataKey="absent"
                  name="Absent"
                  fill="#F87171"
                  radius={[5, 5, 0, 0]}
                />

                <Legend
                  wrapperStyle={{ fontSize: "11px" }}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* ACADEMIC PERFORMANCE */}
        <ChartCard
          title="Academic Performance"
          subtitle="Student distribution by examination grades."
          action={
            <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600">
              Term II <ChevronDown size={14} />
            </button>
          }
        >
          <div className="mb-4 flex items-center justify-between rounded-lg bg-blue-50 p-3">
            <div>
              <p className="text-xs text-gray-500">
                Overall pass rate
              </p>
              <h3 className="mt-1 text-2xl font-bold text-gray-900">
                95.2%
              </h3>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-blue-600">
              <TrendingUp size={20} />
            </div>
          </div>

          <div className="h-[190px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} barSize={32}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#edf0f5"
                />

                <XAxis
                  dataKey="grade"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                />

                <Tooltip />

                <Bar
                  dataKey="students"
                  name="Students"
                  fill="#6366F1"
                  radius={[5, 5, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </section>

      {/* BOTTOM SECTION */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

        {/* RECENT STUDENTS */}
        <div className="overflow-hidden rounded-xl border border-gray-200 bg-white xl:col-span-2">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Recently Registered Students
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Latest student registrations.
              </p>
            </div>

            <button className="text-xs font-semibold text-blue-600 hover:text-blue-800">
              View all students →
            </button>
          </div>

          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[550px] text-left">
              <thead>
                <tr className="bg-gray-50 text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                  <th className="px-5 py-3">Student</th>
                  <th className="px-5 py-3">Student ID</th>
                  <th className="px-5 py-3">Class</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {students.map((student) => (
                  <tr
                    key={student.id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold ${student.color}`}
                        >
                          {student.initials}
                        </div>

                        <span className="whitespace-nowrap text-xs font-semibold text-gray-800">
                          {student.name}
                        </span>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-3 text-[11px] text-gray-500">
                      {student.id}
                    </td>

                    <td className="whitespace-nowrap px-5 py-3 text-xs text-gray-600">
                      {student.class}
                    </td>

                    <td className="px-5 py-3">
                      <StatusBadge status={student.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="border-t border-gray-100 px-5 py-3 text-center">
            <button className="text-xs font-semibold text-gray-500 hover:text-blue-600">
              View all registrations
            </button>
          </div>
        </div>

        {/* EVENTS AND ACTIVITIES */}
        <div className="space-y-5">

          {/* UPCOMING EVENTS */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Upcoming Events
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  Important school activities.
                </p>
              </div>

              <CalendarDays size={19} className="text-gray-400" />
            </div>

            <div className="space-y-4">
              {events.map((event) => (
                <div key={event.title} className="flex gap-3">
                  <div className={`mt-1 h-9 w-1 shrink-0 rounded-full ${event.color}`} />

                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-semibold text-gray-800">
                      {event.title}
                    </h4>

                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <CalendarDays size={12} />
                        {event.date}
                      </span>

                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {event.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-5 w-full rounded-lg border border-gray-200 py-2.5 text-xs font-semibold text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600">
              View Calendar
            </button>
          </div>

          {/* RECENT ACTIVITY */}
          <div className="rounded-xl border border-gray-200 bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-gray-900">
                  Recent Activity
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  Latest system activities.
                </p>
              </div>

              <Activity size={19} className="text-gray-400" />
            </div>

            <div className="space-y-5">
              {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <div key={activity.title} className="flex gap-3">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${activity.color}`}>
                      <Icon size={16} />
                    </div>

                    <div className="min-w-0">
                      <h4 className="text-xs font-semibold text-gray-800">
                        {activity.title}
                      </h4>

                      <p className="mt-1 text-[10px] text-gray-400">
                        {activity.description}
                      </p>

                      <p className="mt-1 text-[10px] text-gray-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 py-5">
        <p className="text-[11px] text-gray-400">
          © {currentYear} SARMS. All rights reserved.
        </p>

        <div className="flex items-center gap-2 text-[11px] text-gray-400">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          System operational
        </div>
      </footer>

    </div>
  );
}

export default Dashboard;
