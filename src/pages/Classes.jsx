
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  School,
  Users,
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
  BookOpen,
  UserRound,
  Layers,
  CheckCircle2,
  DoorOpen,
} from "lucide-react";

import { schoolAPI } from "../services/school";

const toUiClass = (row) => ({
  id: row.id,
  name: row.name || "",
  stream: row.stream || "",
  level: row.level || "",
  classTeacher: row.class_teacher || "",
  capacity: row.capacity ?? 0,
  room: row.room || "",
  status: row.status || "Active",
});

const toApiClass = (form) => ({
  name: form.name,
  stream: form.stream || null,
  level: form.level || null,
  class_teacher: form.classTeacher || null,
  capacity: Number(form.capacity) || null,
  room: form.room || null,
  status: form.status || "Active",
});

const teacherOptions = [
  "Marie Claire",
  "Jean Claude",
  "Emmanuel Habimana",
  "Alice Mukamana",
  "Patrick Niyonzima",
  "Grace Uwamahoro",
  "David Mugisha",
  "Beatrice Ingabire",
];

const emptyForm = {
  name: "S1",
  stream: "A",
  level: "Ordinary Level",
  classTeacher: "",
  capacity: 40,
  room: "",
  status: "Active",
};

function classLabel(item) {
  return `${item.name} ${item.stream}`;
}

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
  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        status === "Active"
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function ClassModal({ mode, item, onClose, onSave }) {
  const [form, setForm] = useState(item ? { ...item } : { ...emptyForm });
  const isView = mode === "view";
  const isEdit = mode === "edit";

  const inputClass =
    "mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50 disabled:text-slate-500";

  const update = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const submit = (e) => {
    e.preventDefault();

    if (!form.room.trim()) {
      alert("Please enter a classroom or room number.");
      return;
    }

    if (!form.classTeacher) {
      alert("Please assign a class teacher.");
      return;
    }

    if (!Number.isInteger(Number(form.capacity)) || Number(form.capacity) < 1) {
      alert("Capacity must be a positive whole number.");
      return;
    }

    onSave({
      ...form,
      capacity: Number(form.capacity),
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isView ? "Class Details" : isEdit ? "Edit Class" : "Create New Class"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Manage class information and teacher assignments.
            </p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        {isView && item && (
          <div className="flex items-center gap-4 border-b border-slate-100 bg-blue-50/60 px-6 py-5">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <School size={27} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">{classLabel(item)}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.level}</p>
              <div className="mt-2"><StatusBadge status={item.status} /></div>
            </div>
          </div>
        )}

        <form onSubmit={submit} className="flex-1 space-y-5 overflow-y-auto p-6">
          <section>
            <h3 className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-900">
              <BookOpen size={17} className="text-blue-600" />
              Class Information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium text-slate-700">Class Level</label>
                <select disabled={isView} value={form.name} onChange={(e) => update("name", e.target.value)} className={inputClass}>
                  {["S1", "S2", "S3", "S4", "S5", "S6"].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Stream</label>
                <select disabled={isView} value={form.stream} onChange={(e) => update("stream", e.target.value)} className={inputClass}>
                  {["A", "B", "C", "D"].map((v) => <option key={v}>{v}</option>)}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Education Level</label>
                <select disabled={isView} value={form.level} onChange={(e) => update("level", e.target.value)} className={inputClass}>
                  <option>Ordinary Level</option>
                  <option>Advanced Level</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Maximum Capacity</label>
                <input type="number" min="1" disabled={isView} value={form.capacity} onChange={(e) => update("capacity", e.target.value)} className={inputClass} />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Classroom</label>
                <input disabled={isView} value={form.room} onChange={(e) => update("room", e.target.value)} placeholder="e.g. Room 101" className={inputClass} />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-700">Class Status</label>
                <select disabled={isView} value={form.status} onChange={(e) => update("status", e.target.value)} className={inputClass}>
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </section>

          <div className="border-t border-slate-100" />

          <section>
            <h3 className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-900">
              <UserRound size={17} className="text-blue-600" />
              Class Teacher Assignment
            </h3>

            <label className="text-sm font-medium text-slate-700">Class Teacher</label>
            <select disabled={isView} value={form.classTeacher} onChange={(e) => update("classTeacher", e.target.value)} className={inputClass}>
              <option value="">Select a teacher</option>
              {teacherOptions.map((teacher) => (
                <option key={teacher}>{teacher}</option>
              ))}
            </select>
            <p className="mt-2 text-xs text-slate-400">
              In production, populate this list from active teacher records.
            </p>
          </section>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <button type="button" onClick={onClose} className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
              {isView ? "Close" : "Cancel"}
            </button>
            {!isView && (
              <button type="submit" className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                {isEdit ? "Save Changes" : "Create Class"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Classes() {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [studentCounts, setStudentCounts] = useState({});

  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [modal, setModal] = useState(null);

  const pageSize = 8;

  const loadClasses = useCallback(async () => {
    setLoading(true);
    try {
      const [classRes, studentRes] = await Promise.all([
        schoolAPI.classes.list({ limit: 200, sort: "name", order: "ASC" }),
        schoolAPI.students.list({ limit: 1000 }),
      ]);
      const rows = Array.isArray(classRes?.data) ? classRes.data : [];
      const students = Array.isArray(studentRes?.data) ? studentRes.data : [];
      const mapped = rows.map(toUiClass);
      const counts = {};
      for (const item of mapped) {
        const label = `${item.name} ${item.stream}`.trim();
        counts[item.id] = students.filter(
          (student) => String(student.class_name || "").trim() === label
        ).length;
      }
      setClasses(mapped);
      setStudentCounts(counts);
    } catch (err) {
      alert(err?.message || "Failed to load classes.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadClasses, 0);
    return () => clearTimeout(timer);
  }, [loadClasses]);

  const getCount = useCallback((id) => studentCounts[id] || 0, [studentCounts]);

  const stats = useMemo(() => {
    const active = classes.filter((item) => item.status === "Active");
    return {
      total: classes.length,
      active: active.length,
      students: classes.reduce((sum, item) => sum + getCount(item.id), 0),
      capacity: active.reduce((sum, item) => sum + item.capacity, 0),
    };
  }, [classes, getCount]);

  const filteredClasses = useMemo(() => {
    return classes.filter((item) => {
      const query = search.toLowerCase();
      const matchesSearch = [
        classLabel(item),
        item.classTeacher,
        item.room,
        item.level,
      ].some((value) => value.toLowerCase().includes(query));

      const matchesLevel = levelFilter === "All" || item.level === levelFilter;
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesLevel && matchesStatus;
    });
  }, [classes, search, levelFilter, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredClasses.length / pageSize));
  const paginatedClasses = filteredClasses.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const saveClass = async (form) => {
    try {
      if (modal.mode === "create") {
        await schoolAPI.classes.create(toApiClass(form));
      } else {
        await schoolAPI.classes.update(modal.item.id, toApiClass(form));
      }
      setModal(null);
      await loadClasses();
    } catch (err) {
      alert(err?.message || "Failed to save class.");
    }
  };

  const deleteClass = async (item) => {
    if (getCount(item.id) > 0) {
      alert("This class has enrolled students. Archive it instead of deleting it.");
      return;
    }

    if (!window.confirm(`Delete ${classLabel(item)}?`)) return;

    try {
      await schoolAPI.classes.remove(item.id);
      await loadClasses();
    } catch (err) {
      alert(err?.message || "Failed to delete class.");
    }
  };

  const exportCSV = () => {
    const headers = ["Class", "Stream", "Level", "Class Teacher", "Room", "Capacity", "Students", "Status"];
    const rows = filteredClasses.map((item) => [
      item.name,
      item.stream,
      item.level,
      item.classTeacher,
      item.room,
      item.capacity,
      getCount(item.id),
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "sarms-classes.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch("");
    setLevelFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  const changeFilter = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Management</span>
            <span>/</span>
            <span className="text-blue-600">Classes</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Classes Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize classes, streams, classroom capacity and class teachers.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button onClick={exportCSV} className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">
            <Download size={17} />
            Export
          </button>
          <button onClick={() => setModal({ mode: "create", item: null })} className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700">
            <Plus size={18} />
            Add Class
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Classes" value={stats.total} description="Registered classes" icon={School} color="blue" />
        <StatCard title="Active Classes" value={stats.active} description="Currently running" icon={CheckCircle2} color="green" />
        <StatCard title="Total Students" value={stats.students} description="Across listed classes" icon={Users} color="purple" />
        <StatCard title="Total Capacity" value={stats.capacity} description="Available active class seats" icon={Layers} color="amber" />
      </div>

      {/* Level overview */}
      <div className="mb-7 grid grid-cols-1 gap-4 md:grid-cols-2">
        {["Ordinary Level", "Advanced Level"].map((level) => {
          const levelClasses = classes.filter((item) => item.level === level);
          const enrolled = levelClasses.reduce((sum, item) => sum + getCount(item.id), 0);

          return (
            <div key={level} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <GraduationCap size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{level}</h3>
                    <p className="mt-1 text-xs text-slate-400">School level overview</p>
                  </div>
                </div>
                <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-700">
                  {levelClasses.length} classes
                </span>
              </div>
              <div className="mt-5 flex items-center gap-6">
                <div>
                  <p className="text-xs text-slate-400">Students</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">{enrolled}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-400">Average per class</p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {levelClasses.length ? Math.round(enrolled / levelClasses.length) : 0}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Directory */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-bold text-slate-900">All Classes</h2>
            <p className="mt-1 text-xs text-slate-400">{loading ? "Loading classes..." : `${filteredClasses.length} class(es) found`}</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => changeFilter(setSearch, e.target.value)}
                placeholder="Search classes..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>
            <button
              onClick={() => setShowFilters((prev) => !prev)}
              className={`flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${
                showFilters ? "border-blue-200 bg-blue-50 text-blue-700" : "border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50 p-5 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-slate-500">Education Level</label>
              <select value={levelFilter} onChange={(e) => changeFilter(setLevelFilter, e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm">
                <option value="All">All Levels</option>
                <option>Ordinary Level</option>
                <option>Advanced Level</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500">Status</label>
              <select value={statusFilter} onChange={(e) => changeFilter(setStatusFilter, e.target.value)} className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm">
                <option value="All">All Statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={clearFilters} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100">
                Clear Filters
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Class</th>
                <th className="px-5 py-4">Education Level</th>
                <th className="px-5 py-4">Class Teacher</th>
                <th className="px-5 py-4">Classroom</th>
                <th className="px-5 py-4">Enrollment</th>
                <th className="px-5 py-4">Capacity</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {paginatedClasses.map((item) => {
                const count = getCount(item.id);
                const percentage = item.capacity ? Math.min((count / item.capacity) * 100, 100) : 0;
                const full = count >= item.capacity;

                return (
                  <tr key={item.id} className="transition hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                          <School size={19} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-800">{classLabel(item)}</p>
                          <p className="mt-0.5 text-xs text-slate-400">Stream {item.stream}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">{item.level}</td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-700">
                        <UserRound size={15} className="text-slate-400" />
                        {item.classTeacher}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <DoorOpen size={15} className="text-slate-400" />
                        {item.room}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="w-32">
                        <div className="mb-1.5 flex justify-between text-xs">
                          <span className="font-semibold text-slate-700">{count} students</span>
                          <span className="text-slate-400">{Math.round(percentage)}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${full ? "bg-amber-500" : "bg-blue-500"}`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-600">
                      {item.capacity}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={item.status} />
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => setModal({ mode: "view", item })} title="View class" className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600">
                          <Eye size={17} />
                        </button>
                        <button onClick={() => setModal({ mode: "edit", item })} title="Edit class" className="rounded-lg p-2 text-slate-400 hover:bg-amber-50 hover:text-amber-600">
                          <Pencil size={16} />
                        </button>
                        <button onClick={() => deleteClass(item)} title="Delete class" className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {paginatedClasses.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-16 text-center">
                    <School size={28} className="mx-auto text-slate-300" />
                    <h3 className="mt-3 font-semibold text-slate-700">No classes found</h3>
                    <p className="mt-1 text-sm text-slate-400">Try changing your search or filters.</p>
                    <button onClick={clearFilters} className="mt-3 text-sm font-semibold text-blue-600">
                      Clear filters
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
            Showing {filteredClasses.length ? (currentPage - 1) * pageSize + 1 : 0} to {Math.min(currentPage * pageSize, filteredClasses.length)} of {filteredClasses.length} classes
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronLeft size={17} />
            </button>
            <span className="px-2 text-sm font-medium text-slate-600">
              Page {currentPage} of {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 disabled:opacity-40"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>

      {modal && (
        <ClassModal
          mode={modal.mode}
          item={modal.item}
          onClose={() => setModal(null)}
          onSave={saveClass}
        />
      )}
    </div>
  );
}
