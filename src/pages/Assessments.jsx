
import React, { useMemo, useRef, useState } from "react";
import {
  ClipboardList,
  FileText,
  CalendarDays,
  Upload,
  Download,
  Trash2,
  Eye,
  Search,
  Plus,
  X,
  Filter,
  BookOpen,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  FolderOpen,
  FileSpreadsheet,
  FileImage,
  File,
  Pencil,
  GraduationCap,
  Printer,
} from "lucide-react";

const initialAssessments = [
  {
    id: 1,
    title: "Term II Mathematics Examination",
    type: "End of Term",
    academicYear: "2026",
    term: "Term II",
    className: "S4 A",
    subject: "Mathematics",
    date: "2026-11-18",
    startTime: "09:00",
    duration: 120,
    venue: "Examination Hall",
    totalMarks: 100,
    passMarks: 50,
    status: "Scheduled",
    description: "End of term mathematics examination.",
  },
  {
    id: 2,
    title: "Physics Continuous Assessment",
    type: "CAT",
    academicYear: "2026",
    term: "Term II",
    className: "S5 PCM",
    subject: "Physics",
    date: "2026-11-13",
    startTime: "10:00",
    duration: 60,
    venue: "Room 12",
    totalMarks: 40,
    passMarks: 20,
    status: "Completed",
    description: "Second continuous assessment.",
  },
  {
    id: 3,
    title: "English Mid-Term Examination",
    type: "Mid-Term",
    academicYear: "2026",
    term: "Term II",
    className: "S2 A",
    subject: "English",
    date: "2026-11-20",
    startTime: "08:00",
    duration: 90,
    venue: "Room 04",
    totalMarks: 100,
    passMarks: 50,
    status: "Draft",
    description: "",
  },
  {
    id: 4,
    title: "Biology Practical Assessment",
    type: "Practical",
    academicYear: "2026",
    term: "Term II",
    className: "S6 PCB",
    subject: "Biology",
    date: "2026-11-25",
    startTime: "11:00",
    duration: 120,
    venue: "Science Laboratory",
    totalMarks: 50,
    passMarks: 25,
    status: "Scheduled",
    description: "Practical laboratory assessment.",
  },
];

const initialFiles = [
  {
    id: 1,
    name: "Mathematics_Term_II_Question_Paper.pdf",
    category: "Question Paper",
    assessment: "Term II Mathematics Examination",
    uploadedBy: "Administrator",
    uploadedAt: "2026-11-10",
    size: "1.8 MB",
    type: "application/pdf",
    url: null,
  },
  {
    id: 2,
    name: "Physics_Marking_Guide.docx",
    category: "Marking Scheme",
    assessment: "Physics Continuous Assessment",
    uploadedBy: "Teacher",
    uploadedAt: "2026-11-09",
    size: "245 KB",
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    url: null,
  },
  {
    id: 3,
    name: "S4_Mathematics_Results.xlsx",
    category: "Results",
    assessment: "Term II Mathematics Examination",
    uploadedBy: "Administrator",
    uploadedAt: "2026-11-08",
    size: "560 KB",
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    url: null,
  },
];

const categories = [
  "Question Paper",
  "Answer Key",
  "Marking Scheme",
  "Attendance Sheet",
  "Results",
  "Other",
];

const classes = [
  "S1 A", "S1 B", "S2 A", "S2 B", "S3 A", "S3 B",
  "S4 A", "S4 PCM", "S4 PCB", "S5 A", "S5 PCM", "S5 PCB",
  "S6 A", "S6 PCM", "S6 PCB",
];

const subjects = [
  "Mathematics",
  "English",
  "Kinyarwanda",
  "Physics",
  "Chemistry",
  "Biology",
  "Geography",
  "History",
  "Computer Science",
];

const emptyAssessment = {
  title: "",
  type: "End of Term",
  academicYear: "2026",
  term: "Term II",
  className: "S1 A",
  subject: "Mathematics",
  date: "",
  startTime: "08:00",
  duration: 120,
  venue: "",
  totalMarks: 100,
  passMarks: 50,
  status: "Draft",
  description: "",
};

const emptyFile = {
  category: "Question Paper",
  assessment: "",
};

function formatDate(date) {
  if (!date) return "—";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatSize(bytes) {
  if (!bytes) return "—";

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function StatusBadge({ status }) {
  const styles = {
    Scheduled: "bg-blue-50 text-blue-700 border-blue-200",
    Completed: "bg-emerald-50 text-emerald-700 border-emerald-200",
    Draft: "bg-amber-50 text-amber-700 border-amber-200",
    Cancelled: "bg-rose-50 text-rose-700 border-rose-200",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${
        styles[status] || "bg-slate-100 text-slate-600 border-slate-200"
      }`}
    >
      {status}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    violet: "bg-violet-50 text-violet-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-500">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${colors[color]}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function Modal({ title, subtitle, onClose, children, size = "max-w-2xl" }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-[2px]">
      <div
        className={`max-h-[92vh] w-full ${size} overflow-y-auto rounded-2xl bg-white shadow-2xl`}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-200 bg-white px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">{title}</h2>
            {subtitle && (
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            )}
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
          >
            <X size={19} />
          </button>
        </div>

        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

function FileIcon({ type, name }) {
  const extension = name?.split(".").pop()?.toLowerCase();

  if (type?.includes("pdf") || extension === "pdf") {
    return <FileText className="text-rose-600" size={21} />;
  }

  if (
    type?.includes("spreadsheet") ||
    ["xlsx", "xls", "csv"].includes(extension)
  ) {
    return <FileSpreadsheet className="text-emerald-600" size={21} />;
  }

  if (
    type?.startsWith("image/") ||
    ["png", "jpg", "jpeg", "webp"].includes(extension)
  ) {
    return <FileImage className="text-violet-600" size={21} />;
  }

  return <File className="text-blue-600" size={21} />;
}

export default function Assessments() {
  const [assessments, setAssessments] = useState(initialAssessments);
  const [files, setFiles] = useState(initialFiles);

  const [activeTab, setActiveTab] = useState("assessments");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [classFilter, setClassFilter] = useState("All");
  const [fileCategoryFilter, setFileCategoryFilter] = useState("All");

  const [assessmentModal, setAssessmentModal] = useState(false);
  const [fileModal, setFileModal] = useState(false);
  const [detailsModal, setDetailsModal] = useState(null);

  const [editingAssessment, setEditingAssessment] = useState(null);
  const [assessmentForm, setAssessmentForm] = useState(emptyAssessment);
  const [fileForm, setFileForm] = useState(emptyFile);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const [toast, setToast] = useState("");

  const fileInputRef = useRef(null);

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3000);
  };

  const stats = useMemo(() => {
    return {
      total: assessments.length,
      scheduled: assessments.filter((item) => item.status === "Scheduled").length,
      completed: assessments.filter((item) => item.status === "Completed").length,
      documents: files.length,
    };
  }, [assessments, files]);

  const filteredAssessments = useMemo(() => {
    return assessments.filter((item) => {
      const searchMatch =
        `${item.title} ${item.subject} ${item.className} ${item.type}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "All" || item.status === statusFilter;

      const classMatch =
        classFilter === "All" || item.className === classFilter;

      return searchMatch && statusMatch && classMatch;
    });
  }, [assessments, search, statusFilter, classFilter]);

  const filteredFiles = useMemo(() => {
    return files.filter((item) => {
      const searchMatch =
        `${item.name} ${item.category} ${item.assessment}`
          .toLowerCase()
          .includes(search.toLowerCase());

      const categoryMatch =
        fileCategoryFilter === "All" ||
        item.category === fileCategoryFilter;

      return searchMatch && categoryMatch;
    });
  }, [files, search, fileCategoryFilter]);

  const upcomingExams = useMemo(() => {
    return [...assessments]
      .filter((item) => item.status === "Scheduled")
      .sort((a, b) => a.date.localeCompare(b.date))
      .slice(0, 4);
  }, [assessments]);

  const openCreateAssessment = () => {
    setEditingAssessment(null);
    setAssessmentForm(emptyAssessment);
    setAssessmentModal(true);
  };

  const openEditAssessment = (assessment) => {
    setEditingAssessment(assessment);
    setAssessmentForm({ ...assessment });
    setAssessmentModal(true);
  };

  const updateAssessmentField = (field, value) => {
    setAssessmentForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const saveAssessment = (event) => {
    event.preventDefault();

    if (!assessmentForm.title.trim()) {
      notify("Please enter an assessment title.");
      return;
    }

    if (!assessmentForm.date) {
      notify("Please select an examination date.");
      return;
    }

    if (
      Number(assessmentForm.passMarks) > Number(assessmentForm.totalMarks) ||
      Number(assessmentForm.passMarks) < 0
    ) {
      notify("Pass marks must be between zero and total marks.");
      return;
    }

    const payload = {
      ...assessmentForm,
      duration: Number(assessmentForm.duration),
      totalMarks: Number(assessmentForm.totalMarks),
      passMarks: Number(assessmentForm.passMarks),
    };

    if (editingAssessment) {
      setAssessments((previous) =>
        previous.map((item) =>
          item.id === editingAssessment.id
            ? { ...item, ...payload }
            : item
        )
      );

      notify("Assessment updated successfully.");
    } else {
      setAssessments((previous) => [
        {
          id: Date.now(),
          ...payload,
        },
        ...previous,
      ]);

      notify("Assessment created successfully.");
    }

    setAssessmentModal(false);
    setEditingAssessment(null);
  };

  const deleteAssessment = (assessment) => {
    const linkedFiles = files.filter(
      (file) => file.assessment === assessment.title
    );

    if (
      !window.confirm(
        `Delete "${assessment.title}"? ${linkedFiles.length} linked file(s) will remain in file management.`
      )
    ) {
      return;
    }

    setAssessments((previous) =>
      previous.filter((item) => item.id !== assessment.id)
    );

    notify("Assessment deleted.");
  };

  const openFileModal = () => {
    setFileForm({
      category: "Question Paper",
      assessment: assessments[0]?.title || "",
    });
    setSelectedFiles([]);
    setFileModal(true);
  };

  const handleFileSelection = (event) => {
    const selected = Array.from(event.target.files || []);
    setSelectedFiles(selected);
  };

  const uploadFiles = (event) => {
    event.preventDefault();

    if (selectedFiles.length === 0) {
      notify("Select at least one file to upload.");
      return;
    }

    const newFiles = selectedFiles.map((file, index) => ({
      id: Date.now() + index,
      name: file.name,
      category: fileForm.category,
      assessment: fileForm.assessment || "General Document",
      uploadedBy: "Current User",
      uploadedAt: new Date().toISOString().slice(0, 10),
      size: formatSize(file.size),
      type: file.type,
      url: URL.createObjectURL(file),
      fileObject: file,
    }));

    setFiles((previous) => [...newFiles, ...previous]);
    setFileModal(false);
    setSelectedFiles([]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    notify(`${newFiles.length} file(s) added successfully.`);
  };

  const downloadFile = (file) => {
    if (!file.url) {
      notify("This sample file has no stored file content.");
      return;
    }

    const link = document.createElement("a");
    link.href = file.url;
    link.download = file.name;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const deleteFile = (file) => {
    if (!window.confirm(`Delete file "${file.name}"?`)) return;

    if (file.url) {
      URL.revokeObjectURL(file.url);
    }

    setFiles((previous) =>
      previous.filter((item) => item.id !== file.id)
    );

    notify("File deleted successfully.");
  };

  const exportAssessments = () => {
    const headers = [
      "Title",
      "Type",
      "Academic Year",
      "Term",
      "Class",
      "Subject",
      "Date",
      "Start Time",
      "Duration",
      "Venue",
      "Total Marks",
      "Pass Marks",
      "Status",
    ];

    const rows = filteredAssessments.map((item) => [
      item.title,
      item.type,
      item.academicYear,
      item.term,
      item.className,
      item.subject,
      item.date,
      item.startTime,
      item.duration,
      item.venue,
      item.totalMarks,
      item.passMarks,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sarms-assessments.csv";
    link.click();

    URL.revokeObjectURL(url);
    notify("Assessment list exported.");
  };

  const printPage = () => window.print();

  const tabs = [
    { id: "assessments", label: "Assessments", icon: ClipboardList },
    { id: "schedule", label: "Exam Schedule", icon: CalendarDays },
    { id: "files", label: "File Management", icon: FolderOpen },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
              <GraduationCap size={17} />
              <span>Academic Management</span>
              <span>/</span>
              <span className="font-medium text-blue-600">
                Assessment & Exams
              </span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Assessment & Exams
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Manage assessments, examination schedules, marks and academic documents.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={printPage}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <Printer size={17} />
              Print
            </button>

            <button
              onClick={openFileModal}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50"
            >
              <Upload size={17} />
              Upload Files
            </button>

            <button
              onClick={openCreateAssessment}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              <Plus size={18} />
              New Assessment
            </button>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Assessments"
            value={stats.total}
            description="All registered assessments"
            icon={ClipboardList}
            color="blue"
          />

          <StatCard
            title="Scheduled Exams"
            value={stats.scheduled}
            description="Upcoming examinations"
            icon={CalendarDays}
            color="amber"
          />

          <StatCard
            title="Completed"
            value={stats.completed}
            description="Finished assessments"
            icon={CheckCircle2}
            color="emerald"
          />

          <StatCard
            title="Managed Documents"
            value={stats.documents}
            description="Assessment-related files"
            icon={FolderOpen}
            color="violet"
          />
        </div>

        {/* Main tabs */}
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap border-b border-slate-200 px-3 sm:px-5">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSearch("");
                  }}
                  className={`flex items-center gap-2 border-b-2 px-4 py-4 text-sm font-semibold transition ${
                    active
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Icon size={17} />
                  {tab.label}

                  {tab.id === "files" && (
                    <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                      {files.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Assessments tab */}
          {activeTab === "assessments" && (
            <div className="space-y-5 p-5">
              <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Assessment Records
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Create and manage school assessments and examinations.
                  </p>
                </div>

                <button
                  onClick={exportAssessments}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download size={16} />
                  Export CSV
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="relative md:col-span-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search assessment..."
                    className={`${inputClass} pl-10`}
                  />
                </div>

                <div className="relative">
                  <Filter
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className={`${inputClass} appearance-none pl-9`}
                  >
                    <option value="All">All statuses</option>
                    <option value="Draft">Draft</option>
                    <option value="Scheduled">Scheduled</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="relative">
                  <Users
                    size={16}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className={`${inputClass} appearance-none pl-9`}
                  >
                    <option value="All">All classes</option>
                    {classes.map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[1050px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-4 font-semibold">Assessment</th>
                      <th className="px-4 py-4 font-semibold">Class / Subject</th>
                      <th className="px-4 py-4 font-semibold">Date & Time</th>
                      <th className="px-4 py-4 font-semibold">Duration</th>
                      <th className="px-4 py-4 font-semibold">Marks</th>
                      <th className="px-4 py-4 font-semibold">Status</th>
                      <th className="px-4 py-4 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredAssessments.map((item) => (
                      <tr key={item.id} className="transition hover:bg-slate-50">
                        <td className="px-4 py-4">
                          <div className="font-semibold text-slate-800">
                            {item.title}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            {item.type} · {item.term} · {item.academicYear}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-medium text-slate-800">
                            {item.className}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            {item.subject}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-medium text-slate-700">
                            {formatDate(item.date)}
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            {item.startTime}
                          </div>
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {item.duration} minutes
                        </td>

                        <td className="px-4 py-4">
                          <div className="font-semibold text-slate-700">
                            {item.totalMarks} marks
                          </div>
                          <div className="mt-1 text-xs text-slate-500">
                            Pass: {item.passMarks}
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <StatusBadge status={item.status} />
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              title="View details"
                              onClick={() => setDetailsModal(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Eye size={17} />
                            </button>

                            <button
                              title="Edit assessment"
                              onClick={() => openEditAssessment(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              title="Delete assessment"
                              onClick={() => deleteAssessment(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredAssessments.length === 0 && (
                      <tr>
                        <td colSpan="7" className="px-4 py-14 text-center">
                          <ClipboardList
                            size={32}
                            className="mx-auto mb-3 text-slate-300"
                          />
                          <p className="font-semibold text-slate-700">
                            No assessments found
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            Try changing your filters or create a new assessment.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="text-xs text-slate-500">
                Showing {filteredAssessments.length} of {assessments.length} assessments
              </div>
            </div>
          )}

          {/* Schedule tab */}
          {activeTab === "schedule" && (
            <div className="space-y-5 p-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Examination Schedule
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    View upcoming examination dates, venues and times.
                  </p>
                </div>

                <button
                  onClick={openCreateAssessment}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Plus size={17} />
                  Schedule Exam
                </button>
              </div>

              {upcomingExams.length > 0 ? (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                  {upcomingExams.map((exam) => (
                    <div
                      key={exam.id}
                      className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <CalendarDays size={21} />
                          </div>

                          <div>
                            <h3 className="font-bold text-slate-900">
                              {exam.title}
                            </h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {exam.className} · {exam.subject}
                            </p>
                          </div>
                        </div>

                        <StatusBadge status={exam.status} />
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                        <div>
                          <p className="text-xs text-slate-500">Exam date</p>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <CalendarDays size={15} className="text-blue-500" />
                            {formatDate(exam.date)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">Start time</p>
                          <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-700">
                            <Clock size={15} className="text-blue-500" />
                            {exam.startTime}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">Duration</p>
                          <p className="mt-1 text-sm font-semibold text-slate-700">
                            {exam.duration} minutes
                          </p>
                        </div>

                        <div>
                          <p className="text-xs text-slate-500">Venue</p>
                          <p className="mt-1 text-sm font-semibold text-slate-700">
                            {exam.venue || "Not assigned"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex justify-end">
                        <button
                          onClick={() => openEditAssessment(exam)}
                          className="text-sm font-semibold text-blue-600 hover:text-blue-700"
                        >
                          Edit schedule
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-300 py-14 text-center">
                  <CalendarDays
                    size={34}
                    className="mx-auto mb-3 text-slate-300"
                  />
                  <p className="font-semibold text-slate-700">
                    No upcoming exams
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    Schedule an assessment to see it here.
                  </p>
                </div>
              )}

              <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle size={19} className="mt-0.5 text-blue-600" />
                  <div>
                    <h3 className="text-sm font-semibold text-blue-900">
                      Examination scheduling
                    </h3>
                    <p className="mt-1 text-sm text-blue-800">
                      Before publishing a schedule, verify teacher availability,
                      room capacity, class conflicts and examination duration.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* File management tab */}
          {activeTab === "files" && (
            <div className="space-y-5 p-5">
              <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
                <div>
                  <h2 className="font-bold text-slate-900">
                    Examination File Management
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Organize question papers, marking guides, answer keys and results.
                  </p>
                </div>

                <button
                  onClick={openFileModal}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
                >
                  <Upload size={17} />
                  Upload Documents
                </button>
              </div>

              {/* File summary */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {categories.map((category) => {
                  const count = files.filter(
                    (file) => file.category === category
                  ).length;

                  return (
                    <button
                      key={category}
                      onClick={() =>
                        setFileCategoryFilter(
                          fileCategoryFilter === category ? "All" : category
                        )
                      }
                      className={`rounded-lg border p-3 text-left transition ${
                        fileCategoryFilter === category
                          ? "border-blue-300 bg-blue-50"
                          : "border-slate-200 bg-white hover:border-slate-300"
                      }`}
                    >
                      <p className="text-xs font-medium text-slate-500">
                        {category}
                      </p>
                      <p className="mt-2 text-xl font-bold text-slate-900">
                        {count}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* File search and filter */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search files by name or assessment..."
                    className={`${inputClass} pl-10`}
                  />
                </div>

                <select
                  value={fileCategoryFilter}
                  onChange={(e) => setFileCategoryFilter(e.target.value)}
                  className={`${inputClass} sm:max-w-[220px]`}
                >
                  <option value="All">All file categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* File table */}
              <div className="overflow-x-auto rounded-lg border border-slate-200">
                <table className="w-full min-w-[850px] text-left text-sm">
                  <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                    <tr>
                      <th className="px-4 py-4 font-semibold">Document</th>
                      <th className="px-4 py-4 font-semibold">Category</th>
                      <th className="px-4 py-4 font-semibold">Assessment</th>
                      <th className="px-4 py-4 font-semibold">Uploaded by</th>
                      <th className="px-4 py-4 font-semibold">Date / Size</th>
                      <th className="px-4 py-4 text-right font-semibold">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredFiles.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50">
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                              <FileIcon type={item.type} name={item.name} />
                            </div>

                            <div className="max-w-[250px]">
                              <p className="truncate font-semibold text-slate-800">
                                {item.name}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {item.type || "Document"}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-4">
                          <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                            {item.category}
                          </span>
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {item.assessment}
                        </td>

                        <td className="px-4 py-4 text-slate-600">
                          {item.uploadedBy}
                        </td>

                        <td className="px-4 py-4">
                          <p className="text-slate-700">
                            {formatDate(item.uploadedAt)}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.size}
                          </p>
                        </td>

                        <td className="px-4 py-4">
                          <div className="flex justify-end gap-1">
                            <button
                              title="Download file"
                              onClick={() => downloadFile(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                            >
                              <Download size={17} />
                            </button>

                            <button
                              title="Delete file"
                              onClick={() => deleteFile(item)}
                              className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}

                    {filteredFiles.length === 0 && (
                      <tr>
                        <td colSpan="6" className="px-4 py-14 text-center">
                          <FolderOpen
                            size={34}
                            className="mx-auto mb-3 text-slate-300"
                          />
                          <p className="font-semibold text-slate-700">
                            No documents found
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            Upload an examination document to get started.
                          </p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <span>
                  Showing {filteredFiles.length} of {files.length} documents
                </span>
                <span>Files uploaded in this session are stored locally in browser memory.</span>
              </div>
            </div>
          )}
        </div>

        {/* Upcoming exams preview */}
        {activeTab !== "schedule" && (
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-bold text-slate-900">
                  Upcoming Examinations
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your next scheduled assessments.
                </p>
              </div>

              <button
                onClick={() => setActiveTab("schedule")}
                className="text-sm font-semibold text-blue-600 hover:text-blue-700"
              >
                View schedule
              </button>
            </div>

            <div className="space-y-3">
              {upcomingExams.length > 0 ? (
                upcomingExams.slice(0, 3).map((exam) => (
                  <div
                    key={exam.id}
                    className="flex flex-col justify-between gap-3 rounded-lg border border-slate-100 p-3 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                        <BookOpen size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-slate-800">
                          {exam.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {exam.className} · {exam.subject}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-left sm:text-right">
                        <p className="text-sm font-semibold text-slate-700">
                          {formatDate(exam.date)}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {exam.startTime}
                        </p>
                      </div>
                      <StatusBadge status={exam.status} />
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-6 text-center text-sm text-slate-500">
                  No scheduled examinations.
                </p>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col justify-between gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500 sm:flex-row">
          <p>SARMS · Assessment & Examination Management</p>
          <p>Academic Year 2026 · Term II</p>
        </div>
      </div>

      {/* Create / Edit Assessment Modal */}
      {assessmentModal && (
        <Modal
          title={editingAssessment ? "Edit Assessment" : "Create Assessment"}
          subtitle="Enter the assessment details and examination schedule."
          onClose={() => setAssessmentModal(false)}
        >
          <form onSubmit={saveAssessment} className="space-y-5">
            <Field label="Assessment Title">
              <input
                required
                value={assessmentForm.title}
                onChange={(e) => updateAssessmentField("title", e.target.value)}
                placeholder="e.g. Mathematics Term II Examination"
                className={inputClass}
              />
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Assessment Type">
                <select
                  value={assessmentForm.type}
                  onChange={(e) => updateAssessmentField("type", e.target.value)}
                  className={inputClass}
                >
                  <option>End of Term</option>
                  <option>Mid-Term</option>
                  <option>CAT</option>
                  <option>Practical</option>
                  <option>Mock Examination</option>
                  <option>National Examination</option>
                  <option>Other</option>
                </select>
              </Field>

              <Field label="Status">
                <select
                  value={assessmentForm.status}
                  onChange={(e) => updateAssessmentField("status", e.target.value)}
                  className={inputClass}
                >
                  <option>Draft</option>
                  <option>Scheduled</option>
                  <option>Completed</option>
                  <option>Cancelled</option>
                </select>
              </Field>

              <Field label="Academic Year">
                <input
                  value={assessmentForm.academicYear}
                  onChange={(e) => updateAssessmentField("academicYear", e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Term">
                <select
                  value={assessmentForm.term}
                  onChange={(e) => updateAssessmentField("term", e.target.value)}
                  className={inputClass}
                >
                  <option>Term I</option>
                  <option>Term II</option>
                  <option>Term III</option>
                </select>
              </Field>

              <Field label="Class">
                <select
                  value={assessmentForm.className}
                  onChange={(e) => updateAssessmentField("className", e.target.value)}
                  className={inputClass}
                >
                  {classes.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>

              <Field label="Subject">
                <select
                  value={assessmentForm.subject}
                  onChange={(e) => updateAssessmentField("subject", e.target.value)}
                  className={inputClass}
                >
                  {subjects.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </Field>

              <Field label="Examination Date">
                <input
                  required
                  type="date"
                  value={assessmentForm.date}
                  onChange={(e) => updateAssessmentField("date", e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Start Time">
                <input
                  type="time"
                  value={assessmentForm.startTime}
                  onChange={(e) => updateAssessmentField("startTime", e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Duration (minutes)">
                <input
                  type="number"
                  min="1"
                  value={assessmentForm.duration}
                  onChange={(e) => updateAssessmentField("duration", e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Examination Venue">
                <input
                  value={assessmentForm.venue}
                  onChange={(e) => updateAssessmentField("venue", e.target.value)}
                  placeholder="e.g. Examination Hall"
                  className={inputClass}
                />
              </Field>

              <Field label="Total Marks">
                <input
                  type="number"
                  min="1"
                  value={assessmentForm.totalMarks}
                  onChange={(e) => updateAssessmentField("totalMarks", e.target.value)}
                  className={inputClass}
                />
              </Field>

              <Field label="Pass Marks">
                <input
                  type="number"
                  min="0"
                  value={assessmentForm.passMarks}
                  onChange={(e) => updateAssessmentField("passMarks", e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Description / Instructions">
              <textarea
                rows="3"
                value={assessmentForm.description}
                onChange={(e) => updateAssessmentField("description", e.target.value)}
                placeholder="Add examination instructions..."
                className={inputClass}
              />
            </Field>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setAssessmentModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {editingAssessment ? "Save Changes" : "Create Assessment"}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Upload Files Modal */}
      {fileModal && (
        <Modal
          title="Upload Examination Files"
          subtitle="Upload and classify documents associated with an assessment."
          onClose={() => setFileModal(false)}
        >
          <form onSubmit={uploadFiles} className="space-y-5">
            <Field label="Document Category">
              <select
                value={fileForm.category}
                onChange={(e) =>
                  setFileForm((previous) => ({
                    ...previous,
                    category: e.target.value,
                  }))
                }
                className={inputClass}
              >
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </Field>

            <Field label="Related Assessment">
              <select
                value={fileForm.assessment}
                onChange={(e) =>
                  setFileForm((previous) => ({
                    ...previous,
                    assessment: e.target.value,
                  }))
                }
                className={inputClass}
              >
                <option value="">General Document</option>
                {assessments.map((assessment) => (
                  <option key={assessment.id} value={assessment.title}>
                    {assessment.title}
                  </option>
                ))}
              </select>
            </Field>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Select Documents
              </label>

              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileSelection}
                className="hidden"
                id="assessment-file-input"
              />

              <label
                htmlFor="assessment-file-input"
                className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-9 text-center transition hover:border-blue-400 hover:bg-blue-50/50"
              >
                <div className="mb-3 rounded-full bg-blue-100 p-3 text-blue-600">
                  <Upload size={23} />
                </div>

                <p className="text-sm font-semibold text-slate-800">
                  Click to select files
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  Select PDF, Word, Excel, PowerPoint or image documents.
                </p>
              </label>
            </div>

            {selectedFiles.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-semibold text-slate-700">
                  Selected files ({selectedFiles.length})
                </p>

                {selectedFiles.map((file, index) => (
                  <div
                    key={`${file.name}-${index}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-2">
                      <FileIcon type={file.type} name={file.name} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-slate-800">
                          {file.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatSize(file.size)}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setSelectedFiles((previous) =>
                          previous.filter((_, i) => i !== index)
                        )
                      }
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <X size={17} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
              <div className="flex items-start gap-2">
                <AlertCircle size={17} className="mt-0.5 shrink-0 text-amber-600" />
                <p className="text-xs leading-5 text-amber-800">
                  This demonstration stores uploaded files temporarily in browser
                  memory. Use secure backend storage for permanent documents and
                  sensitive examination papers.
                </p>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-slate-100 pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setFileModal(false)}
                className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={selectedFiles.length === 0}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Upload size={16} />
                Upload {selectedFiles.length > 0 ? selectedFiles.length : ""} Files
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Assessment Details Modal */}
      {detailsModal && (
        <Modal
          title="Assessment Details"
          subtitle="Full examination information."
          onClose={() => setDetailsModal(null)}
        >
          <div className="space-y-5">
            <div className="rounded-xl bg-blue-50 p-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white p-3 text-blue-600 shadow-sm">
                  <ClipboardList size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">
                    {detailsModal.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    {detailsModal.type} · {detailsModal.term}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                ["Academic Year", detailsModal.academicYear],
                ["Class", detailsModal.className],
                ["Subject", detailsModal.subject],
                ["Examination Date", formatDate(detailsModal.date)],
                ["Start Time", detailsModal.startTime],
                ["Duration", `${detailsModal.duration} minutes`],
                ["Venue", detailsModal.venue || "Not assigned"],
                ["Total Marks", detailsModal.totalMarks],
                ["Pass Marks", detailsModal.passMarks],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-slate-200 p-3">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">
                Status
              </p>
              <StatusBadge status={detailsModal.status} />
            </div>

            {detailsModal.description && (
              <div>
                <p className="mb-1 text-sm font-semibold text-slate-700">
                  Description
                </p>
                <p className="text-sm leading-6 text-slate-600">
                  {detailsModal.description}
                </p>
              </div>
            )}

            <div className="flex justify-end border-t border-slate-100 pt-4">
              <button
                onClick={() => {
                  setDetailsModal(null);
                  openEditAssessment(detailsModal);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                <Pencil size={16} />
                Edit Assessment
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex max-w-sm items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-xl">
          <CheckCircle2 size={19} className="shrink-0 text-emerald-600" />
          <p className="text-sm font-medium text-slate-700">{toast}</p>
        </div>
      )}
    </div>
  );
}
