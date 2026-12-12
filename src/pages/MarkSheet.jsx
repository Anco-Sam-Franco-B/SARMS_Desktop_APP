import { useMemo, useState } from "react";
import {
  ClipboardList,
  Award,
  Search,
  Download,
  Save,
  Filter,
  CheckCircle2,
  AlertCircle,
  TrendingUp,
  Users,
  X,
  FileCheck2,
  ChartColumn,
  ChevronRight,
  LockKeyhole,
  PencilLine,
  RotateCcw,
  CircleHelp,
  Target,
} from "lucide-react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  AreaChart,
  Area,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

/*
|--------------------------------------------------------------------------
| SARMS MARKSHEET MANAGEMENT
|--------------------------------------------------------------------------
| Features:
| - Trade -> Term -> Class -> Stream -> Subject -> Assessment
| - View all assessments or individual assessment results
| - Separate marks-entry sheet
| - Student marks validation
| - Grade distribution analytics
| - Assessment completion tracking
| - CSV export
|
| IMPORTANT:
| This version uses demonstration data and local React state.
| Connect it to your PostgreSQL API before production use.
|--------------------------------------------------------------------------
*/

const trades = [
  {
    id: "SD",
    name: "Software Development",
    classes: ["L3", "L4"],
    subjects: [
      "Programming",
      "Database Design",
      "Web Development",
      "Computer Systems",
    ],
  },
  {
    id: "NIT",
    name: "Networking & Internet Technology",
    classes: ["L3", "L4"],
    subjects: [
      "Network Fundamentals",
      "Routing & Switching",
      "Computer Systems",
      "Network Security",
    ],
  },
  {
    id: "ELC",
    name: "Electrical Technology",
    classes: ["L3", "L4"],
    subjects: [
      "Electrical Principles",
      "Installation Practice",
      "Electronics",
      "Technical Drawing",
    ],
  },
];

const terms = ["Term I", "Term II", "Term III"];

const streams = ["A", "B"];

const assessmentDefinitions = [
  {
    id: "ca1",
    name: "CAT 1",
    category: "Continuous Assessment",
    max: 20,
    weight: 20,
    date: "2026-02-12",
  },
  {
    id: "ca2",
    name: "CAT 2",
    category: "Continuous Assessment",
    max: 20,
    weight: 20,
    date: "2026-03-18",
  },
  {
    id: "practical",
    name: "Practical",
    category: "Practical",
    max: 20,
    weight: 20,
    date: "2026-04-08",
  },
  {
    id: "exam",
    name: "End Term Exam",
    category: "Examination",
    max: 40,
    weight: 40,
    date: "2026-04-22",
  },
];

const gradeScale = [
  { min: 80, grade: "A", remark: "Excellent", color: "#059669" },
  { min: 70, grade: "B", remark: "Very Good", color: "#2563eb" },
  { min: 60, grade: "C", remark: "Good", color: "#0891b2" },
  { min: 50, grade: "D", remark: "Satisfactory", color: "#d97706" },
  { min: 0, grade: "F", remark: "Needs Improvement", color: "#e11d48" },
];

const initialStudents = [
  {
    id: 1,
    admissionNo: "TVET-001",
    firstName: "Jean",
    lastName: "Claude",
    gender: "Male",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 2,
    admissionNo: "TVET-002",
    firstName: "Marie",
    lastName: "Claire",
    gender: "Female",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 3,
    admissionNo: "TVET-003",
    firstName: "Emmanuel",
    lastName: "Habimana",
    gender: "Male",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 4,
    admissionNo: "TVET-004",
    firstName: "Alice",
    lastName: "Mukamana",
    gender: "Female",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 5,
    admissionNo: "TVET-005",
    firstName: "Patrick",
    lastName: "Niyonzima",
    gender: "Male",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 6,
    admissionNo: "TVET-006",
    firstName: "Grace",
    lastName: "Uwamahoro",
    gender: "Female",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 7,
    admissionNo: "TVET-007",
    firstName: "David",
    lastName: "Mugisha",
    gender: "Male",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 8,
    admissionNo: "TVET-008",
    firstName: "Beatrice",
    lastName: "Ingabire",
    gender: "Female",
    tradeId: "SD",
    className: "L3",
    stream: "A",
  },
  {
    id: 9,
    admissionNo: "TVET-009",
    firstName: "Samuel",
    lastName: "Uwimana",
    gender: "Male",
    tradeId: "NIT",
    className: "L3",
    stream: "A",
  },
  {
    id: 10,
    admissionNo: "TVET-010",
    firstName: "Diane",
    lastName: "Mukeshimana",
    gender: "Female",
    tradeId: "NIT",
    className: "L3",
    stream: "A",
  },
  {
    id: 11,
    admissionNo: "TVET-011",
    firstName: "Eric",
    lastName: "Munyaneza",
    gender: "Male",
    tradeId: "ELC",
    className: "L3",
    stream: "B",
  },
  {
    id: 12,
    admissionNo: "TVET-012",
    firstName: "Aline",
    lastName: "Uwase",
    gender: "Female",
    tradeId: "ELC",
    className: "L3",
    stream: "B",
  },
];

const initialMarkValues = {
  1: { ca1: 17, ca2: 16, practical: 18, exam: 34 },
  2: { ca1: 18, ca2: 19, practical: 17, exam: 36 },
  3: { ca1: 12, ca2: 14, practical: 15, exam: 27 },
  4: { ca1: 15, ca2: 16, practical: 16, exam: 30 },
  5: { ca1: 10, ca2: 12, practical: 13, exam: 24 },
  6: { ca1: 19, ca2: 18, practical: 20, exam: 37 },
  7: { ca1: 14, ca2: 15, practical: 14, exam: 29 },
  8: { ca1: 16, ca2: 17, practical: 18, exam: 33 },
  9: { ca1: 15, ca2: 16, practical: 17, exam: 31 },
  10: { ca1: 18, ca2: 17, practical: 18, exam: 35 },
  11: { ca1: 13, ca2: 14, practical: 15, exam: 28 },
  12: { ca1: 17, ca2: 18, practical: 19, exam: 34 },
};

const inputClass =
  "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

const colors = [
  "#2563eb",
  "#0d9488",
  "#8b5cf6",
  "#f59e0b",
  "#e11d48",
];

function gradeFor(percent) {
  return gradeScale.find((grade) => percent >= grade.min) || gradeScale[4];
}

function sumMarks(values, selectedAssessments) {
  const entered = selectedAssessments.filter(
    (assessment) =>
      values?.[assessment.id] !== "" &&
      values?.[assessment.id] !== null &&
      values?.[assessment.id] !== undefined
  );

  if (!entered.length) return null;

  const raw = entered.reduce(
    (sum, assessment) => sum + Number(values[assessment.id]),
    0
  );

  const maximum = entered.reduce(
    (sum, assessment) => sum + assessment.max,
    0
  );

  return maximum ? (raw / maximum) * 100 : null;
}

function StatCard({ title, value, note, icon: Icon, tone = "blue" }) {
  const tones = {
    blue: "bg-blue-50 text-blue-700",
    teal: "bg-teal-50 text-teal-700",
    violet: "bg-violet-50 text-violet-700",
    amber: "bg-amber-50 text-amber-700",
    rose: "bg-rose-50 text-rose-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-xs text-slate-500">{note}</p>
        </div>

        <div className={`rounded-xl p-3 ${tones[tone]}`}>
          <Icon size={20} />
        </div>
      </div>
    </div>
  );
}

function GradePill({ percent }) {
  if (percent === null || Number.isNaN(percent)) {
    return (
      <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
        Pending
      </span>
    );
  }

  const grade = gradeFor(percent);

  const classes = {
    A: "bg-emerald-50 text-emerald-700",
    B: "bg-blue-50 text-blue-700",
    C: "bg-cyan-50 text-cyan-700",
    D: "bg-amber-50 text-amber-700",
    F: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`rounded-lg px-2.5 py-1 text-xs font-bold ${classes[grade.grade]}`}
    >
      {grade.grade}
    </span>
  );
}

function ChartCard({ title, subtitle, children, className = "" }) {
  return (
    <section
      className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm ${className}`}
    >
      <div className="mb-4">
        <h3 className="font-bold text-slate-900">{title}</h3>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>

      <div className="h-64">{children}</div>
    </section>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Select...",
}) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </span>

      <select
        className={inputClass}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value="">{placeholder}</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function MarkSheet() {
  const [activeTab, setActiveTab] = useState("results");

  const [marks, setMarks] = useState(initialMarkValues);

  const [tradeId, setTradeId] = useState("SD");
  const [term, setTerm] = useState("Term II");
  const [className, setClassName] = useState("L3");
  const [stream, setStream] = useState("A");
  const [subject, setSubject] = useState("Programming");

  const [assessmentId, setAssessmentId] = useState("all");
  const [entryAssessmentId, setEntryAssessmentId] = useState("ca1");

  const [search, setSearch] = useState("");
  const [editingEnabled, setEditingEnabled] = useState(true);
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState("");

  const trade = trades.find((item) => item.id === tradeId);

  const classOptions = (trade?.classes || []).map((item) => ({
    value: item,
    label: item,
  }));

  const subjectOptions = (trade?.subjects || []).map((item) => ({
    value: item,
    label: item,
  }));

  const selectedAssessments =
    assessmentId === "all"
      ? assessmentDefinitions
      : assessmentDefinitions.filter((item) => item.id === assessmentId);

  const activeEntryAssessment =
    assessmentDefinitions.find((item) => item.id === entryAssessmentId) ||
    assessmentDefinitions[0];

  const roster = useMemo(
    () =>
      initialStudents.filter(
        (student) =>
          student.tradeId === tradeId &&
          student.className === className &&
          student.stream === stream
      ),
    [tradeId, className, stream]
  );

  const filteredStudents = useMemo(
    () =>
      roster.filter((student) =>
        `${student.firstName} ${student.lastName} ${student.admissionNo}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [roster, search]
  );

  const records = useMemo(
    () =>
      filteredStudents.map((student) => {
        const values = marks[student.id] || {};
        const percentage = sumMarks(values, selectedAssessments);

        const complete = selectedAssessments.every(
          (assessment) =>
            values[assessment.id] !== undefined &&
            values[assessment.id] !== null &&
            values[assessment.id] !== ""
        );

        return {
          ...student,
          values,
          percentage,
          complete,
          grade:
            percentage === null ? null : gradeFor(percentage),
        };
      }),
    [filteredStudents, marks, selectedAssessments]
  );

  const analytics = useMemo(() => {
    const completeRecords = records.filter(
      (record) => record.complete && record.percentage !== null
    );

    const average = completeRecords.length
      ? completeRecords.reduce(
          (sum, record) => sum + record.percentage,
          0
        ) / completeRecords.length
      : 0;

    const passed = completeRecords.filter(
      (record) => record.percentage >= 50
    ).length;

    const assessmentProgress = selectedAssessments.map((assessment) => {
      const entered = roster.filter((student) => {
        const value = marks[student.id]?.[assessment.id];

        return value !== undefined && value !== null && value !== "";
      }).length;

      const pending = Math.max(roster.length - entered, 0);

      const averageMark = entered
        ? roster.reduce((sum, student) => {
            const value = Number(marks[student.id]?.[assessment.id] || 0);

            return sum + (value / assessment.max) * 100;
          }, 0) / entered
        : 0;

      return {
        name: assessment.name,
        entered,
        pending,
        progress: roster.length ? (entered / roster.length) * 100 : 0,
        average: averageMark,
      };
    });

    return {
      count: roster.length,
      complete: completeRecords.length,
      pending: roster.length - completeRecords.length,
      average,
      passRate: completeRecords.length
        ? (passed / completeRecords.length) * 100
        : 0,
      highest: completeRecords.length
        ? Math.max(...completeRecords.map((record) => record.percentage))
        : 0,
      lowest: completeRecords.length
        ? Math.min(...completeRecords.map((record) => record.percentage))
        : 0,
      gradeDistribution: ["A", "B", "C", "D", "F"].map((grade) => ({
        grade,
        count: completeRecords.filter(
          (record) => record.grade.grade === grade
        ).length,
      })),
      assessmentProgress,
      gender: ["Male", "Female"].map((gender) => ({
        name: gender,
        value: completeRecords.filter(
          (record) => record.gender === gender
        ).length,
      })),
    };
  }, [records, roster, marks, selectedAssessments]);

  const assessmentCompletion = analytics.assessmentProgress.length
    ? analytics.assessmentProgress.reduce(
        (sum, assessment) => sum + assessment.progress,
        0
      ) / analytics.assessmentProgress.length
    : 0;

  const setContextTrade = (value) => {
    const nextTrade = trades.find((item) => item.id === value);

    setTradeId(value);
    setClassName(nextTrade?.classes[0] || "");
    setStream("A");
    setSubject(nextTrade?.subjects[0] || "");
    setSearch("");
    setSaved(false);
    setNotice("");
  };

  const updateMark = (studentId, assessment, raw) => {
    if (raw === "") {
      setMarks((previous) => ({
        ...previous,
        [studentId]: {
          ...previous[studentId],
          [assessment.id]: "",
        },
      }));

      setSaved(false);
      return;
    }

    const value = Number(raw);

    if (
      !Number.isFinite(value) ||
      value < 0 ||
      value > assessment.max
    ) {
      return;
    }

    setMarks((previous) => ({
      ...previous,
      [studentId]: {
        ...previous[studentId],
        [assessment.id]: value,
      },
    }));

    setSaved(false);
  };

  const saveMarks = () => {
    const incomplete = roster.filter((student) => {
      const value = marks[student.id]?.[entryAssessmentId];

      return (
        value === undefined ||
        value === null ||
        value === "" ||
        Number(value) < 0 ||
        Number(value) > activeEntryAssessment.max
      );
    });

    if (incomplete.length) {
      setNotice(
        `${incomplete.length} student mark(s) are still missing for ${activeEntryAssessment.name}.`
      );
      return;
    }

    /*
     * Replace this demonstration action with an authenticated API request.
     *
     * Example:
     * await api.post("/marks/bulk", {
     *   tradeId,
     *   term,
     *   className,
     *   stream,
     *   subject,
     *   assessmentId: entryAssessmentId,
     *   records: roster.map(student => ({
     *     studentId: student.id,
     *     mark: marks[student.id][entryAssessmentId]
     *   }))
     * });
     */

    console.log("Marks ready for API save", {
      tradeId,
      term,
      className,
      stream,
      subject,
      assessment: activeEntryAssessment,
      records: roster.map((student) => ({
        studentId: student.id,
        mark: marks[student.id]?.[entryAssessmentId],
      })),
    });

    setSaved(true);
    setNotice(
      "Marks validated in this demo. No database changes were made."
    );
  };

  const clearAssessmentMarks = () => {
    const confirmed = window.confirm(
      `Clear all entered marks for ${activeEntryAssessment.name} in this class?`
    );

    if (!confirmed) return;

    setMarks((previous) => {
      const updated = { ...previous };

      roster.forEach((student) => {
        updated[student.id] = {
          ...updated[student.id],
          [entryAssessmentId]: "",
        };
      });

      return updated;
    });

    setSaved(false);
    setNotice("");
  };

  const exportCsv = () => {
    const headers = [
      "Admission No",
      "Student",
      ...selectedAssessments.map(
        (assessment) => `${assessment.name} / ${assessment.max}`
      ),
      "Average %",
      "Grade",
      "Status",
    ];

    const rows = records.map((record) => [
      record.admissionNo,
      `${record.firstName} ${record.lastName}`,
      ...selectedAssessments.map(
        (assessment) => record.values[assessment.id] ?? ""
      ),
      record.percentage === null
        ? ""
        : record.percentage.toFixed(1),
      record.grade?.grade || "",
      record.complete ? "Complete" : "Pending",
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const url = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8;",
      })
    );

    const link = document.createElement("a");

    link.href = url;
    link.download = `marks-${tradeId}-${className}${stream}-${term}-${subject}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const tabs = [
    {
      id: "results",
      label: "Results & Analytics",
      icon: ChartColumn,
    },
    {
      id: "entry",
      label: "Marks Entry Sheet",
      icon: PencilLine,
    },
    {
      id: "progress",
      label: "Assessment Progress",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1700px] space-y-6">
        {/* HEADER */}

        <header className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
              <span>Academics</span>
              <ChevronRight size={13} />
              <span className="text-blue-700">MarkSheet</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-blue-600 p-3 text-white shadow-lg shadow-blue-600/20">
                <ClipboardList size={24} />
              </div>

              <div>
                <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Assessment & Marks Management
                </h1>

                <p className="mt-1 text-sm text-slate-500">
                  Manage assessments, enter marks, monitor completion and
                  analyse student performance.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={exportCsv}
              disabled={!records.length}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <Download size={17} />
              Export results
            </button>

            <button
              onClick={() => setEditingEnabled((value) => !value)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold ${
                editingEnabled
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-300 bg-white text-slate-600"
              }`}
            >
              {editingEnabled ? (
                <PencilLine size={16} />
              ) : (
                <LockKeyhole size={16} />
              )}

              {editingEnabled ? "Editing enabled" : "Read only"}
            </button>
          </div>
        </header>

        {/* ACADEMIC SELECTION */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="flex items-center gap-2">
                <Filter size={18} className="text-blue-600" />
                <h2 className="font-bold text-slate-900">
                  Academic selection
                </h2>
              </div>

              <p className="mt-1 text-xs text-slate-500">
                Select the academic structure to load the corresponding
                student register and marks.
              </p>
            </div>

            <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              Selection-driven workspace
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
            <SelectField
              label="1. Trade"
              value={tradeId}
              onChange={setContextTrade}
              options={trades.map((item) => ({
                value: item.id,
                label: item.name,
              }))}
            />

            <SelectField
              label="2. Term"
              value={term}
              onChange={(value) => {
                setTerm(value);
                setSaved(false);
              }}
              options={terms.map((value) => ({
                value,
                label: value,
              }))}
            />

            <SelectField
              label="3. Class / Level"
              value={className}
              onChange={(value) => {
                setClassName(value);
                setSaved(false);
              }}
              options={classOptions}
            />

            <SelectField
              label="4. Stream"
              value={stream}
              onChange={(value) => {
                setStream(value);
                setSaved(false);
              }}
              options={streams.map((value) => ({
                value,
                label: `Stream ${value}`,
              }))}
            />

            <SelectField
              label="5. Subject"
              value={subject}
              onChange={(value) => {
                setSubject(value);
                setSaved(false);
              }}
              options={subjectOptions}
            />

            <SelectField
              label="6. Assessment / Exam"
              value={assessmentId}
              onChange={(value) => {
                setAssessmentId(value);
                setSaved(false);
              }}
              options={[
                { value: "all", label: "All assessments" },
                ...assessmentDefinitions.map((assessment) => ({
                  value: assessment.id,
                  label: `${assessment.name} (${assessment.max})`,
                })),
              ]}
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-4 text-xs">
            {[
              trade?.name,
              term,
              `${className}${stream}`,
              subject,
              assessmentId === "all"
                ? "All assessments"
                : assessmentDefinitions.find(
                    (item) => item.id === assessmentId
                  )?.name,
            ]
              .filter(Boolean)
              .map((value, index) => (
                <span
                  key={`${value}-${index}`}
                  className="rounded-lg bg-slate-100 px-3 py-1.5 font-semibold text-slate-600"
                >
                  {value}
                </span>
              ))}
          </div>
        </section>

        {/* TABS */}

        <div className="flex gap-1 overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
          {tabs.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setNotice("");
                }}
                className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* KPI CARDS */}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard
            title="Students in register"
            value={analytics.count}
            note={`${trade?.name || "Selected trade"} · ${className}${stream}`}
            icon={Users}
            tone="blue"
          />

          <StatCard
            title="Class average"
            value={`${analytics.average.toFixed(1)}%`}
            note={`${analytics.complete} fully assessed students`}
            icon={TrendingUp}
            tone="violet"
          />

          <StatCard
            title="Pass rate"
            value={`${analytics.passRate.toFixed(1)}%`}
            note="Based on complete results · demo 50% pass mark"
            icon={Award}
            tone="teal"
          />

          <StatCard
            title="Marks completed"
            value={`${analytics.complete}/${analytics.count}`}
            note={`${analytics.pending} students with incomplete results`}
            icon={FileCheck2}
            tone="amber"
          />

          <StatCard
            title="Assessment progress"
            value={`${Math.round(assessmentCompletion)}%`}
            note="Average entry completion"
            icon={Target}
            tone="rose"
          />
        </div>

        {/* RESULTS & ANALYTICS */}

        {activeTab === "results" && (
          <>
            <div className="grid gap-5 xl:grid-cols-3">
              <ChartCard
                title="Grade distribution"
                subtitle={`Complete student results · ${
                  assessmentId === "all"
                    ? "all assessments"
                    : "selected assessment"
                }`}
                className="xl:col-span-2"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={analytics.gradeDistribution}
                    margin={{
                      top: 8,
                      right: 12,
                      left: -20,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="grade"
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip />

                    <Bar
                      dataKey="count"
                      name="Students"
                      radius={[7, 7, 0, 0]}
                    >
                      {analytics.gradeDistribution.map((item, index) => (
                        <Cell
                          key={item.grade}
                          fill={colors[index]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard
                title="Gender distribution"
                subtitle="Students with complete marks"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analytics.gender}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={4}
                    >
                      {analytics.gender.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={colors[index]}
                        />
                      ))}
                    </Pie>

                    <Tooltip />
                    <Legend verticalAlign="bottom" />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            <ChartCard
              title="Assessment averages"
              subtitle="Average percentage recorded for each assessment"
            >
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={analytics.assessmentProgress}
                  margin={{
                    top: 8,
                    right: 15,
                    left: -15,
                    bottom: 0,
                  }}
                >
                  <defs>
                    <linearGradient
                      id="assessmentAverage"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#2563eb"
                        stopOpacity={0.22}
                      />
                      <stop
                        offset="95%"
                        stopColor="#2563eb"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                  />

                  <YAxis
                    domain={[0, 100]}
                    axisLine={false}
                    tickLine={false}
                  />

                  <Tooltip
                    formatter={(value) =>
                      `${Number(value).toFixed(1)}%`
                    }
                  />

                  <Area
                    type="monotone"
                    dataKey="average"
                    name="Average"
                    stroke="#2563eb"
                    strokeWidth={3}
                    fill="url(#assessmentAverage)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </ChartCard>

            {/* RESULTS TABLE */}

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Student results
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    Marks for the selected trade, term, class, stream and
                    subject.
                  </p>
                </div>

                <div className="relative w-full sm:max-w-xs">
                  <Search
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                    placeholder="Search student..."
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[900px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Student</th>
                      <th className="px-4 py-3">Admission No.</th>

                      {selectedAssessments.map((assessment) => (
                        <th
                          key={assessment.id}
                          className="px-3 py-3 text-center"
                        >
                          {assessment.name}
                          <span className="block font-normal normal-case">
                            /{assessment.max}
                          </span>
                        </th>
                      ))}

                      <th className="px-4 py-3 text-center">
                        Average
                      </th>
                      <th className="px-4 py-3 text-center">
                        Grade
                      </th>
                      <th className="px-4 py-3">Result status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {records.map((record) => (
                      <tr
                        key={record.id}
                        className="hover:bg-slate-50/70"
                      >
                        <td className="px-4 py-3">
                          <div className="font-semibold text-slate-800">
                            {record.firstName} {record.lastName}
                          </div>

                          <div className="text-xs text-slate-400">
                            {record.gender}
                          </div>
                        </td>

                        <td className="px-4 py-3 text-xs font-medium text-slate-500">
                          {record.admissionNo}
                        </td>

                        {selectedAssessments.map((assessment) => (
                          <td
                            key={assessment.id}
                            className="px-3 py-3 text-center font-semibold text-slate-700"
                          >
                            {record.values[assessment.id] ?? (
                              <span className="text-slate-300">—</span>
                            )}
                          </td>
                        ))}

                        <td className="px-4 py-3 text-center font-bold text-slate-900">
                          {record.percentage === null
                            ? "—"
                            : `${record.percentage.toFixed(1)}%`}
                        </td>

                        <td className="px-4 py-3 text-center">
                          <GradePill percent={record.percentage} />
                        </td>

                        <td className="px-4 py-3">
                          <span
                            className={`text-xs font-semibold ${
                              record.complete
                                ? "text-emerald-700"
                                : "text-amber-700"
                            }`}
                          >
                            {record.complete ? "Complete" : "Incomplete"}
                          </span>
                        </td>
                      </tr>
                    ))}

                    {!records.length && (
                      <tr>
                        <td
                          colSpan={selectedAssessments.length + 5}
                          className="px-4 py-12 text-center text-slate-500"
                        >
                          No students found for this selection.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <span>
                  {records.length} student records ·{" "}
                  {selectedAssessments.length} assessment(s)
                </span>

                <span>
                  Average is normalized to 100% across selected
                  assessment maxima.
                </span>
              </div>
            </section>
          </>
        )}

        {/* MARKS ENTRY */}

        {activeTab === "entry" && (
          <>
            <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-white p-2 text-blue-700">
                  <CircleHelp size={19} />
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900">
                    Marks entry context
                  </h3>

                  <p className="mt-1 text-sm text-slate-600">
                    Enter marks for one assessment at a time. The trade,
                    term, class, stream and subject above define the
                    register. Select the assessment below, then enter
                    marks against each student.
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <SelectField
                  label="Assessment / Exam to enter"
                  value={entryAssessmentId}
                  onChange={(value) => {
                    setEntryAssessmentId(value);
                    setSaved(false);
                    setNotice("");
                  }}
                  options={assessmentDefinitions.map((assessment) => ({
                    value: assessment.id,
                    label: `${assessment.name} · ${assessment.max} marks`,
                  }))}
                />

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Maximum mark
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {activeEntryAssessment.max}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Marks entered
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {
                      roster.filter((student) => {
                        const value =
                          marks[student.id]?.[entryAssessmentId];

                        return (
                          value !== undefined &&
                          value !== null &&
                          value !== ""
                        );
                      }).length
                    }{" "}
                    / {roster.length}
                  </p>
                </div>

                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Assessment date
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {activeEntryAssessment.date}
                  </p>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Student mark entry sheet
                  </h2>

                  <p className="mt-1 text-xs text-slate-500">
                    {trade?.name} · {term} · {className}
                    {stream} · {subject} · {activeEntryAssessment.name}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={clearAssessmentMarks}
                    disabled={!editingEnabled}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600 disabled:opacity-40"
                  >
                    <RotateCcw size={14} />
                    Clear this assessment
                  </button>

                  <button
                    onClick={saveMarks}
                    disabled={!editingEnabled || !roster.length}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-40"
                  >
                    <Save size={16} />
                    Validate & save
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[760px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-5 py-3">No.</th>
                      <th className="px-5 py-3">Student name</th>
                      <th className="px-5 py-3">Admission No.</th>
                      <th className="px-5 py-3 text-center">
                        Mark / {activeEntryAssessment.max}
                      </th>
                      <th className="px-5 py-3 text-center">Progress</th>
                      <th className="px-5 py-3">Entry status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {roster.map((student, index) => {
                      const value =
                        marks[student.id]?.[entryAssessmentId] ?? "";

                      const valid =
                        value !== "" &&
                        Number(value) >= 0 &&
                        Number(value) <= activeEntryAssessment.max;

                      return (
                        <tr
                          key={student.id}
                          className="hover:bg-slate-50/70"
                        >
                          <td className="px-5 py-3 text-slate-400">
                            {index + 1}
                          </td>

                          <td className="px-5 py-3">
                            <div className="font-semibold text-slate-800">
                              {student.firstName} {student.lastName}
                            </div>

                            <div className="text-xs text-slate-400">
                              {student.gender}
                            </div>
                          </td>

                          <td className="px-5 py-3 text-xs text-slate-500">
                            {student.admissionNo}
                          </td>

                          <td className="px-5 py-3 text-center">
                            <input
                              type="number"
                              min="0"
                              max={activeEntryAssessment.max}
                              step="0.5"
                              value={value}
                              disabled={!editingEnabled}
                              onChange={(event) =>
                                updateMark(
                                  student.id,
                                  activeEntryAssessment,
                                  event.target.value
                                )
                              }
                              className={`w-28 rounded-lg border px-3 py-2 text-center font-semibold outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 ${
                                value !== "" && !valid
                                  ? "border-rose-400 bg-rose-50 text-rose-700"
                                  : "border-slate-300 focus:border-blue-500"
                              }`}
                            />
                          </td>

                          <td className="px-5 py-3">
                            <div className="mx-auto h-2 w-24 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-blue-600"
                                style={{
                                  width: `${
                                    valid
                                      ? (Number(value) /
                                          activeEntryAssessment.max) *
                                        100
                                      : 0
                                  }%`,
                                }}
                              />
                            </div>
                          </td>

                          <td className="px-5 py-3">
                            <span
                              className={`text-xs font-semibold ${
                                valid
                                  ? "text-emerald-700"
                                  : "text-amber-700"
                              }`}
                            >
                              {valid ? "Entered" : "Pending"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}

                    {!roster.length && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-5 py-12 text-center text-slate-500"
                        >
                          No enrolled students in this selection.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
                <p className="text-xs text-slate-500">
                  Maximum permitted mark: {activeEntryAssessment.max}.
                  Values outside the range are rejected.
                </p>

                {saved && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 size={15} />
                    Validated (demo only)
                  </span>
                )}
              </div>
            </section>
          </>
        )}

        {/* ASSESSMENT PROGRESS */}

        {activeTab === "progress" && (
          <>
            <div className="grid gap-5 xl:grid-cols-2">
              <ChartCard
                title="Mark entry completion by assessment"
                subtitle="Entered marks compared with students still pending"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={analytics.assessmentProgress}
                    margin={{
                      top: 8,
                      right: 10,
                      left: -18,
                      bottom: 0,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                    />

                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                    />

                    <Tooltip />
                    <Legend />

                    <Bar
                      dataKey="entered"
                      name="Entered"
                      stackId="a"
                      fill="#0d9488"
                      radius={[5, 5, 0, 0]}
                    />

                    <Bar
                      dataKey="pending"
                      name="Pending"
                      stackId="a"
                      fill="#e2e8f0"
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard
                title="Average mark by assessment"
                subtitle="Average percentage among students with entered marks"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={analytics.assessmentProgress}>
                    <PolarGrid />
                    <PolarAngleAxis
                      dataKey="name"
                      tick={{ fontSize: 11 }}
                    />
                    <PolarRadiusAxis
                      domain={[0, 100]}
                      tick={{ fontSize: 10 }}
                    />

                    <Radar
                      name="Average %"
                      dataKey="average"
                      stroke="#2563eb"
                      fill="#2563eb"
                      fillOpacity={0.2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="mb-4">
                <h2 className="font-bold text-slate-900">
                  Assessment completion tracker
                </h2>

                <p className="mt-1 text-xs text-slate-500">
                  Progress is calculated from marks currently present in
                  the demo state.
                </p>
              </div>

              <div className="space-y-5">
                {analytics.assessmentProgress.map((assessment) => (
                  <div key={assessment.name}>
                    <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {assessment.name}
                        </p>

                        <p className="text-xs text-slate-500">
                          {assessment.entered} entered ·{" "}
                          {assessment.pending} pending
                        </p>
                      </div>

                      <span className="text-sm font-bold text-slate-800">
                        {Math.round(assessment.progress)}%
                      </span>
                    </div>

                    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all"
                        style={{
                          width: `${assessment.progress}%`,
                        }}
                      />
                    </div>

                    <p className="mt-1.5 text-xs text-slate-500">
                      Average: {assessment.average.toFixed(1)}% of
                      maximum mark
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <h2 className="font-bold text-slate-900">
                Class result readiness
              </h2>

              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-emerald-50 p-4">
                  <p className="text-xs font-semibold text-emerald-700">
                    Fully assessed
                  </p>

                  <p className="mt-1 text-2xl font-bold text-emerald-800">
                    {analytics.complete}
                  </p>
                </div>

                <div className="rounded-xl bg-amber-50 p-4">
                  <p className="text-xs font-semibold text-amber-700">
                    Incomplete
                  </p>

                  <p className="mt-1 text-2xl font-bold text-amber-800">
                    {analytics.pending}
                  </p>
                </div>

                <div className="rounded-xl bg-blue-50 p-4">
                  <p className="text-xs font-semibold text-blue-700">
                    Highest average
                  </p>

                  <p className="mt-1 text-2xl font-bold text-blue-800">
                    {analytics.highest.toFixed(1)}%
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {/* NOTIFICATIONS */}

        {notice && (
          <div
            className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
              notice.startsWith("Marks validated")
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-amber-200 bg-amber-50 text-amber-800"
            }`}
          >
            <AlertCircle size={17} className="mt-0.5 shrink-0" />

            {notice}

            <button
              onClick={() => setNotice("")}
              className="ml-auto"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* GRADING SCALE */}

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center gap-2">
            <Award size={18} className="text-blue-600" />

            <h2 className="font-bold text-slate-900">
              Illustrative grading scale
            </h2>
          </div>

          <p className="mb-4 text-xs text-slate-500">
            These grade boundaries and the 50% pass threshold are
            examples only. Configure the approved school or qualification
            grading policy in the database before production use.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            {gradeScale.map((grade) => (
              <div
                key={grade.grade}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3"
              >
                <span
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold text-white"
                  style={{ backgroundColor: grade.color }}
                >
                  {grade.grade}
                </span>

                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {grade.min}% and above
                  </p>

                  <p className="text-xs text-slate-500">
                    {grade.remark}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <footer className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 sm:flex-row">
          <span>SARMS · Assessment & Marks Management</span>
          <span>
            Sample records only · Local state · Not connected to PostgreSQL
          </span>
        </footer>
      </div>
    </div>
  );
}