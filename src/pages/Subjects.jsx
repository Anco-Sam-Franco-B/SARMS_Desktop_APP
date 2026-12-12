
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  BookMarked,
  GraduationCap,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  Filter,
  ChevronLeft,
  ChevronRight,
  Check,
  School,
  ClipboardList,
  UserRound,
} from "lucide-react";

import { schoolAPI } from "../services/school";

const initialSubjects = [
  {
    id: 1,
    code: "MAT",
    name: "Mathematics",
    category: "Sciences",
    level: "Core",
    description: "Numerical reasoning, algebra, geometry and mathematical problem solving.",
    teacher: "Jean Claude",
    classes: ["S1 A", "S2 A", "S3 A", "S4 A", "S5 A", "S6 A"],
    status: "Active",
  },
  {
    id: 2,
    code: "BIO",
    name: "Biology",
    category: "Sciences",
    level: "Core",
    description: "Study of living organisms and biological systems.",
    teacher: "Marie Claire",
    classes: ["S3 A", "S4 A", "S5 A", "S6 A"],
    status: "Active",
  },
  {
    id: 3,
    code: "PHY",
    name: "Physics",
    category: "Sciences",
    level: "Core",
    description: "Study of matter, energy, forces and physical phenomena.",
    teacher: "Emmanuel Habimana",
    classes: ["S4 A", "S5 A", "S6 A"],
    status: "Active",
  },
  {
    id: 4,
    code: "CHE",
    name: "Chemistry",
    category: "Sciences",
    level: "Core",
    description: "Study of matter, chemical reactions and laboratory science.",
    teacher: "Grace Uwamahoro",
    classes: ["S4 B", "S5 B", "S6 B"],
    status: "Active",
  },
  {
    id: 5,
    code: "ENG",
    name: "English",
    category: "Languages",
    level: "Core",
    description: "English language, communication, reading and writing.",
    teacher: "Alice Mukamana",
    classes: ["S1 A", "S2 A", "S3 A", "S4 A"],
    status: "Active",
  },
  {
    id: 6,
    code: "KIN",
    name: "Kinyarwanda",
    category: "Languages",
    level: "Core",
    description: "Kinyarwanda language, literature and communication.",
    teacher: "Beatrice Ingabire",
    classes: ["S1 A", "S2 A", "S3 A"],
    status: "Active",
  },
  {
    id: 7,
    code: "HIS",
    name: "History",
    category: "Humanities",
    level: "Core",
    description: "Historical events, societies and historical interpretation.",
    teacher: "Patrick Niyonzima",
    classes: ["S1 B", "S2 B", "S3 B"],
    status: "Active",
  },
  {
    id: 8,
    code: "GEO",
    name: "Geography",
    category: "Humanities",
    level: "Optional",
    description: "Physical geography, human geography and environmental studies.",
    teacher: "David Mugisha",
    classes: ["S4 A", "S5 A"],
    status: "Active",
  },
  {
    id: 9,
    code: "ICT",
    name: "Computer Science",
    category: "Technology",
    level: "Optional",
    description: "Computing, programming, digital systems and information technology.",
    teacher: "Unassigned",
    classes: ["S4 B", "S5 B"],
    status: "Inactive",
  },
  {
    id: 10,
    code: "ECO",
    name: "Economics",
    category: "Humanities",
    level: "Optional",
    description: "Economic principles, markets and resource management.",
    teacher: "Unassigned",
    classes: ["S5 A", "S6 A"],
    status: "Active",
  },
];

const classOptions = [
  "S1 A", "S1 B", "S2 A", "S2 B",
  "S3 A", "S3 B", "S4 A", "S4 B",
  "S5 A", "S5 B", "S6 A", "S6 B",
];

const teacherOptions = [
  "Jean Claude",
  "Marie Claire",
  "Emmanuel Habimana",
  "Alice Mukamana",
  "Patrick Niyonzima",
  "Grace Uwamahoro",
  "David Mugisha",
  "Beatrice Ingabire",
];

const categories = [
  "Sciences",
  "Languages",
  "Humanities",
  "Technology",
  "Arts",
  "Business",
  "Other",
];

const emptyForm = {
  code: "",
  name: "",
  category: "Sciences",
  level: "Core",
  description: "",
  teacher: "Unassigned",
  classes: [],
  status: "Active",
};

const toUiSubject = (row) => ({
  id: row.id,
  code: row.code || "",
  name: row.name || "",
  category: row.category || "",
  level: row.subject_type
    ? row.subject_type.charAt(0).toUpperCase() + row.subject_type.slice(1)
    : "Core",
  description: row.description || "",
  teacher: row.teacher || "Unassigned",
  classes: row.classes
    ? String(row.classes).split(",").map((c) => c.trim()).filter(Boolean)
    : [],
  status: row.is_active === false ? "Inactive" : "Active",
});

const toApiSubject = (form) => ({
  code: String(form.code || "").trim().toUpperCase(),
  name: String(form.name || "").trim(),
  description: form.description || null,
  subject_type: String(form.level || "Core").toLowerCase(),
  category: form.category || null,
  teacher: form.teacher || null,
  classes: Array.isArray(form.classes) ? form.classes.join(", ") : "",
  is_active: form.status === "Active",
  weight: 1,
});

function StatCard({ title, value, description, icon: Icon, color }) {
  const styles = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-emerald-50 text-emerald-600",
    purple: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">{value}</h3>
          <p className="mt-1 text-xs text-slate-400">{description}</p>
        </div>

        <div className={`rounded-xl p-3 ${styles[color]}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700",
    Inactive: "bg-rose-50 text-rose-700",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[status] || styles.Inactive
      }`}
    >
      {status}
    </span>
  );
}

function SubjectModal({ mode, subject, onClose, onSave }) {
  const [form, setForm] = useState(
    subject ? { ...subject, classes: [...subject.classes] } : { ...emptyForm }
  );

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const toggleClass = (className) => {
    setForm((prev) => ({
      ...prev,
      classes: prev.classes.includes(className)
        ? prev.classes.filter((item) => item !== className)
        : [...prev.classes, className],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.code.trim() || !form.name.trim()) {
      alert("Subject code and subject name are required.");
      return;
    }

    onSave(form);
  };

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-500";

  const labelClass = "text-sm font-medium text-slate-700";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isView
                ? "Subject Details"
                : isEdit
                ? "Edit Subject"
                : "Register New Subject"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {isView
                ? "Review subject information and assignments."
                : "Enter subject information and academic assignments."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-6 overflow-y-auto p-6">
          <section>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900">
              <BookOpen size={17} className="text-blue-600" />
              Subject Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Subject Name *</label>
                <input
                  className={inputClass}
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. Mathematics"
                  disabled={isView}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Subject Code *</label>
                <input
                  className={inputClass}
                  value={form.code}
                  onChange={(e) => updateField("code", e.target.value.toUpperCase())}
                  placeholder="e.g. MAT"
                  disabled={isView}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Category</label>
                <select
                  className={inputClass}
                  value={form.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  disabled={isView}
                >
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Subject Type</label>
                <select
                  className={inputClass}
                  value={form.level}
                  onChange={(e) => updateField("level", e.target.value)}
                  disabled={isView}
                >
                  <option>Core</option>
                  <option>Optional</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Assigned Teacher</label>
                <select
                  className={inputClass}
                  value={form.teacher}
                  onChange={(e) => updateField("teacher", e.target.value)}
                  disabled={isView}
                >
                  <option>Unassigned</option>
                  {teacherOptions.map((teacher) => (
                    <option key={teacher}>{teacher}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Status</label>
                <select
                  className={inputClass}
                  value={form.status}
                  onChange={(e) => updateField("status", e.target.value)}
                  disabled={isView}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>

            <div className="mt-4">
              <label className={labelClass}>Description</label>
              <textarea
                rows={3}
                className={inputClass}
                value={form.description}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Describe the subject..."
                disabled={isView}
              />
            </div>
          </section>

          <div className="border-t border-slate-100" />

          <section>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
              <School size={17} className="text-blue-600" />
              Assigned Classes
            </h3>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
              {classOptions.map((className) => {
                const selected = form.classes.includes(className);

                return (
                  <button
                    key={className}
                    type="button"
                    disabled={isView}
                    onClick={() => toggleClass(className)}
                    className={`flex items-center justify-center gap-1.5 rounded-lg border px-2 py-2.5 text-sm font-medium transition ${
                      selected
                        ? "border-blue-500 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600 hover:border-blue-300"
                    } disabled:cursor-default`}
                  >
                    {selected && <Check size={13} />}
                    {className}
                  </button>
                );
              })}
            </div>

            <p className="mt-2 text-xs text-slate-400">
              {form.classes.length} class(es) selected
            </p>
          </section>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              {isView ? "Close" : "Cancel"}
            </button>

            {!isView && (
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {isEdit ? "Save Changes" : "Register Subject"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Subjects() {
  const [subjects, setSubjects] = useState(initialSubjects);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState(null);

  const pageSize = 6;

  const loadSubjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await schoolAPI.subjects.list({
        limit: 300,
        sort: "name",
        order: "ASC",
      });
      const rows = Array.isArray(res?.data) ? res.data : [];
      setSubjects(rows.map(toUiSubject));
    } catch (err) {
      alert(err?.message || "Failed to load subjects.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadSubjects, 0);
    return () => clearTimeout(timer);
  }, [loadSubjects]);

  const stats = useMemo(() => ({
    total: subjects.length,
    active: subjects.filter((s) => s.status === "Active").length,
    core: subjects.filter((s) => s.level === "Core").length,
    optional: subjects.filter((s) => s.level === "Optional").length,
  }), [subjects]);

  const filteredSubjects = useMemo(() => {
    const query = search.toLowerCase();

    return subjects.filter((subject) => {
      const matchesSearch = [
        subject.name,
        subject.code,
        subject.category,
        subject.teacher,
      ].some((value) => value?.toLowerCase().includes(query));

      const matchesCategory =
        categoryFilter === "All" || subject.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || subject.status === statusFilter;

      const matchesLevel =
        levelFilter === "All" || subject.level === levelFilter;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus &&
        matchesLevel
      );
    });
  }, [subjects, search, categoryFilter, statusFilter, levelFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredSubjects.length / pageSize));

  const paginatedSubjects = filteredSubjects.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const changeFilter = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const openModal = (mode, subject = null) => {
    setModal({ mode, subject });
  };

  const closeModal = () => setModal(null);

  const saveSubject = async (form) => {
    try {
      if (modal.mode === "create") {
        await schoolAPI.subjects.create(toApiSubject(form));
      } else {
        await schoolAPI.subjects.update(modal.subject.id, toApiSubject(form));
      }

      closeModal();
      await loadSubjects();
    } catch (err) {
      alert(err?.message || "Failed to save subject.");
    }
  };

  const deleteSubject = async (subject) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove ${subject.name}?`
    );

    if (!confirmed) return;

    try {
      await schoolAPI.subjects.remove(subject.id);
      await loadSubjects();
    } catch (err) {
      alert(err?.message || "Failed to delete subject.");
    }
  };

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setLevelFilter("All");
    setCurrentPage(1);
  };

  const exportCSV = () => {
    const headers = [
      "Subject Code",
      "Subject Name",
      "Category",
      "Type",
      "Assigned Teacher",
      "Assigned Classes",
      "Status",
      "Description",
    ];

    const rows = filteredSubjects.map((subject) => [
      subject.code,
      subject.name,
      subject.category,
      subject.level,
      subject.teacher,
      subject.classes.join("; "),
      subject.status,
      subject.description,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value ?? "").replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sarms-subjects.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Academics</span>
            <span>/</span>
            <span className="text-blue-600">Subjects</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Subjects Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage school subjects, categories, teachers and class assignments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            onClick={() => openModal("create")}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
          >
            <Plus size={18} />
            Add Subject
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Subjects"
          value={stats.total}
          description="Registered school subjects"
          icon={BookOpen}
          color="blue"
        />

        <StatCard
          title="Active Subjects"
          value={stats.active}
          description="Currently available subjects"
          icon={BookMarked}
          color="green"
        />

        <StatCard
          title="Core Subjects"
          value={stats.core}
          description="Compulsory subjects"
          icon={GraduationCap}
          color="purple"
        />

        <StatCard
          title="Optional Subjects"
          value={stats.optional}
          description="Elective subjects"
          icon={ClipboardList}
          color="amber"
        />
      </div>

      {/* Category overview */}
      <div className="mb-7 rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Subject Categories</h2>
            <p className="mt-1 text-xs text-slate-400">
              Distribution of registered subjects
            </p>
          </div>
          <BookOpen size={21} className="text-blue-600" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
          {categories.map((category) => {
            const count = subjects.filter(
              (subject) =>
                subject.category === category && subject.status === "Active"
            ).length;

            return (
              <button
                key={category}
                onClick={() => {
                  setCategoryFilter(category);
                  setCurrentPage(1);
                }}
                className={`rounded-lg border p-3 text-left transition ${
                  categoryFilter === category
                    ? "border-blue-300 bg-blue-50"
                    : "border-slate-100 bg-slate-50 hover:border-blue-200"
                }`}
              >
                <p className="truncate text-xs font-medium text-slate-500">
                  {category}
                </p>
                <p className="mt-2 text-xl font-bold text-slate-900">
                  {count}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Active subjects
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subjects table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-bold text-slate-900">All Subjects</h2>
            <p className="mt-1 text-xs text-slate-400">
              {loading ? "Loading subjects..." : `${filteredSubjects.length} subject(s) found`}
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => changeFilter(setSearch, e.target.value)}
                placeholder="Search subjects..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-64"
              />
            </div>

            <button
              onClick={() => setShowFilters((prev) => !prev)}
              className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${
                showFilters
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50 p-5 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-slate-500">
                Category
              </label>
              <select
                value={categoryFilter}
                onChange={(e) =>
                  changeFilter(setCategoryFilter, e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Categories</option>
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500">
                Subject Type
              </label>
              <select
                value={levelFilter}
                onChange={(e) =>
                  changeFilter(setLevelFilter, e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Types</option>
                <option>Core</option>
                <option>Optional</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) =>
                  changeFilter(setStatusFilter, e.target.value)
                }
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All Statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                Clear Filters
              </button>
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Subject</th>
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Assigned Teacher</th>
                <th className="px-5 py-4">Classes</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedSubjects.map((subject) => (
                <tr
                  key={subject.id}
                  className="transition hover:bg-slate-50/80"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <BookOpen size={19} />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">
                          {subject.name}
                        </p>
                        <p className="mt-0.5 max-w-[220px] truncate text-xs text-slate-400">
                          {subject.description || "No description"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                      {subject.code}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {subject.category}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-semibold ${
                        subject.level === "Core"
                          ? "bg-blue-50 text-blue-700"
                          : "bg-violet-50 text-violet-700"
                      }`}
                    >
                      {subject.level}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <UserRound size={15} className="text-slate-400" />
                      {subject.teacher}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1">
                      {subject.classes.slice(0, 2).map((className) => (
                        <span
                          key={className}
                          className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600"
                        >
                          {className}
                        </span>
                      ))}

                      {subject.classes.length > 2 && (
                        <span className="rounded-md bg-blue-50 px-2 py-1 text-[11px] font-semibold text-blue-700">
                          +{subject.classes.length - 2}
                        </span>
                      )}

                      {subject.classes.length === 0 && (
                        <span className="text-xs text-slate-400">
                          No classes
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={subject.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        onClick={() => openModal("view", subject)}
                        title="View subject"
                        className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={17} />
                      </button>

                      <button
                        onClick={() => openModal("edit", subject)}
                        title="Edit subject"
                        className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => deleteSubject(subject)}
                        title="Delete subject"
                        className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {paginatedSubjects.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-16 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <BookOpen size={23} />
                    </div>
                    <h3 className="mt-3 font-semibold text-slate-700">
                      No subjects found
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>
                    <button
                      onClick={clearFilters}
                      className="mt-3 text-sm font-semibold text-blue-600 hover:text-blue-700"
                    >
                      Clear all filters
                    </button>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredSubjects.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
            </span>
            {" "}to{" "}
            <span className="font-semibold text-slate-700">
              {Math.min(currentPage * pageSize, filteredSubjects.length)}
            </span>
            {" "}of{" "}
            <span className="font-semibold text-slate-700">
              {filteredSubjects.length}
            </span>
            {" "}subjects
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>

            <span className="px-2 text-sm font-medium text-slate-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <SubjectModal
          mode={modal.mode}
          subject={modal.subject}
          onClose={closeModal}
          onSave={saveSubject}
        />
      )}
    </div>
  );
}
