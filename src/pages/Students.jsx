
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  Search,
  Plus,
  Download,
  Eye,
  Pencil,
  Trash2,
  X,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Filter,
  UserRound,
} from "lucide-react";
import { schoolAPI } from "../services/school";

const emptyForm = {
  admissionNo: "",
  firstName: "",
  lastName: "",
  gender: "Male",
  dob: "",
  className: "",
  stream: "",
  email: "",
  phone: "",
  guardian: "",
  guardianPhone: "",
  address: "",
  enrollmentDate: new Date().toISOString().slice(0, 10),
  status: "Active",
};

const toUi = (row) => ({
  id: row.id,
  admissionNo: row.admission_number || "",
  firstName: row.first_name || "",
  lastName: row.last_name || "",
  gender: row.gender ? row.gender.charAt(0).toUpperCase() + row.gender.slice(1) : "Male",
  dob: row.date_of_birth ? String(row.date_of_birth).slice(0, 10) : "",
  className: row.class_name || "",
  stream: row.stream_name || "",
  email: row.email || "",
  phone: row.phone || "",
  guardian: row.guardian_name || "",
  guardianPhone: row.guardian_phone || "",
  address: row.address || "",
  enrollmentDate: row.admission_date ? String(row.admission_date).slice(0, 10) : "",
  status: row.status === "inactive" ? "Inactive" : "Active",
});

const toApi = (form) => ({
  admission_number: form.admissionNo.trim(),
  first_name: form.firstName.trim(),
  last_name: form.lastName.trim(),
  gender: (form.gender || "Male").toLowerCase(),
  date_of_birth: form.dob || null,
  class_name: form.className || null,
  stream_name: form.stream || null,
  email: form.email || null,
  phone: form.phone || null,
  guardian_name: form.guardian || null,
  guardian_phone: form.guardianPhone || null,
  address: form.address || null,
  admission_date: form.enrollmentDate || null,
  status: form.status === "Inactive" ? "inactive" : "active",
});

const classes = [
  "S1 A",
  "S1 B",
  "S2 A",
  "S2 B",
  "S3 A",
  "S3 B",
  "S4 A",
  "S4 B",
  "S5 A",
  "S5 B",
  "S6 A",
  "S6 B",
];

function StatCard({ title, value, subtitle, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const active = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        active
          ? "bg-emerald-50 text-emerald-700"
          : "bg-slate-100 text-slate-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          active ? "bg-emerald-500" : "bg-slate-400"
        }`}
      />
      {status}
    </span>
  );
}

function StudentModal({
  open,
  mode,
  form,
  setForm,
  onClose,
  onSubmit,
}) {
  if (!open) return null;

  const isView = mode === "view";
  const isEdit = mode === "edit";

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 disabled:bg-slate-50 disabled:text-slate-500";

  const field = (label, key, type = "text", required = false) => (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        required={required}
        disabled={isView}
        value={form[key] || ""}
        onChange={(e) =>
          setForm((prev) => ({ ...prev, [key]: e.target.value }))
        }
        className={inputClass}
      />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {isView
                ? "Student profile"
                : isEdit
                ? "Edit student"
                : "Register new student"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {isView
                ? "View student registration information."
                : "Enter the student's academic and personal information."}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <form
          onSubmit={onSubmit}
          className="overflow-y-auto p-6"
        >
          <div className="mb-6 flex items-center gap-3 rounded-xl bg-blue-50 p-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-blue-700">
              <UserRound size={23} />
            </div>
            <div>
              <p className="font-semibold text-slate-900">
                {form.firstName || "New"} {form.lastName || "Student"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {form.admissionNo || "Admission number not assigned"}
              </p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="mb-4 text-sm font-bold text-slate-900">
              Personal information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {field("First name", "firstName", "text", true)}
              {field("Last name", "lastName", "text", true)}
              {field("Admission number", "admissionNo", "text", true)}
              {field("Date of birth", "dob", "date", true)}

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Gender
                </label>
                <select
                  disabled={isView}
                  value={form.gender}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      gender: e.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>

              {field("Email address", "email", "email")}
              {field("Phone number", "phone")}
              {field("Address", "address")}
            </div>
          </div>

          <div className="mb-6 border-t border-slate-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-slate-900">
              Academic information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Class
                </label>
                <select
                  disabled={isView}
                  value={form.className}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      className: e.target.value,
                      stream: e.target.value.split(" ")[1] || "A",
                    }))
                  }
                  className={inputClass}
                >
                  {classes.map((className) => (
                    <option key={className}>{className}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Enrollment date
                </label>
                <input
                  type="date"
                  disabled={isView}
                  value={form.enrollmentDate || ""}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      enrollmentDate: e.target.value,
                    }))
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Account status
                </label>
                <select
                  disabled={isView}
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      status: e.target.value,
                    }))
                  }
                  className={inputClass}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mb-6 border-t border-slate-100 pt-5">
            <h3 className="mb-4 text-sm font-bold text-slate-900">
              Parent / Guardian information
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {field("Guardian name", "guardian")}
              {field("Guardian phone", "guardianPhone")}
            </div>
          </div>

          <div className="flex flex-col-reverse justify-end gap-2 border-t border-slate-100 pt-5 sm:flex-row">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
            >
              {isView ? "Close" : "Cancel"}
            </button>

            {!isView && (
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                {isEdit ? "Save changes" : "Register student"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [classFilter, setClassFilter] = useState("All");
  const [genderFilter, setGenderFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showFilters, setShowFilters] = useState(false);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 6;

  const loadStudents = useCallback(async () => {
    setLoading(true);
    try {
      const res = await schoolAPI.students.list({
        limit: 100,
        sort: "created_at",
        order: "DESC",
      });
      setStudents((Array.isArray(res?.data) ? res.data : []).map(toUi));
    } catch (err) {
      setMessage(err?.message || "Failed to load students.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(loadStudents, 0);
    return () => clearTimeout(timer);
  }, [loadStudents]);

  const totalStudents = students.length;
  const activeStudents = students.filter(
    (student) => student.status === "Active"
  ).length;
  const inactiveStudents = totalStudents - activeStudents;
  const femaleStudents = students.filter(
    (student) => student.gender === "Female"
  ).length;

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const fullName =
        `${student.firstName} ${student.lastName}`.toLowerCase();

      const matchesSearch =
        fullName.includes(search.toLowerCase()) ||
        student.admissionNo.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());

      const matchesClass =
        classFilter === "All" || student.className === classFilter;

      const matchesGender =
        genderFilter === "All" || student.gender === genderFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return (
        matchesSearch &&
        matchesClass &&
        matchesGender &&
        matchesStatus
      );
    });
  }, [students, search, classFilter, genderFilter, statusFilter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredStudents.length / pageSize)
  );

  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const openCreateModal = () => {
    setForm({
      ...emptyForm,
      admissionNo: `SARMS-${new Date().getFullYear()}-${String(
        students.length + 1
      ).padStart(3, "0")}`,
    });
    setSelectedStudent(null);
    setModalMode("create");
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setSelectedStudent(student);
    setForm({ ...student });
    setModalMode("edit");
    setModalOpen(true);
  };

  const openViewModal = (student) => {
    setSelectedStudent(student);
    setForm({ ...student });
    setModalMode("view");
    setModalOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");

    try {
      const payload = toApi(form);

      if (modalMode === "edit" && selectedStudent) {
        await schoolAPI.students.update(selectedStudent.id, payload);
        setMessage("Student information updated successfully.");
      } else {
        await schoolAPI.students.create(payload);
        setMessage("Student registered successfully.");
      }

      setModalOpen(false);
      setCurrentPage(1);
      await loadStudents();
    } catch (err) {
      setMessage(err?.message || "Failed to save student.");
    }
  };

  const deleteStudent = async (student) => {
    const confirmed = window.confirm(
      `Are you sure you want to remove ${student.firstName} ${student.lastName}?`
    );

    if (!confirmed) return;

    try {
      await schoolAPI.students.remove(student.id);
      setMessage("Student removed successfully.");
      await loadStudents();
    } catch (err) {
      setMessage(err?.message || "Failed to remove student.");
    }
  };

  const exportStudents = () => {
    const headers = [
      "Admission Number",
      "First Name",
      "Last Name",
      "Gender",
      "Date of Birth",
      "Class",
      "Email",
      "Phone",
      "Guardian",
      "Guardian Phone",
      "Address",
      "Enrollment Date",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.admissionNo,
      student.firstName,
      student.lastName,
      student.gender,
      student.dob,
      student.className,
      student.email,
      student.phone,
      student.guardian,
      student.guardianPhone,
      student.address,
      student.enrollmentDate,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replaceAll('"', '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "sarms-students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const clearFilters = () => {
    setSearch("");
    setClassFilter("All");
    setGenderFilter("All");
    setStatusFilter("All");
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 text-slate-800 sm:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
            <span>Management</span>
            <ChevronRight size={13} />
            <span className="font-semibold text-blue-600">Students</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Student Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage student registrations, profiles and academic enrollment.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={exportStudents}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <Download size={16} />
            Export students
          </button>

          <button
            onClick={openCreateModal}
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={17} />
            Register student
          </button>
        </div>
      </div>

      {/* Notification */}
      {message && (
        <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          <span>{message}</span>
          <button
            onClick={() => setMessage("")}
            className="text-emerald-700"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="mb-7 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total students"
          value={totalStudents.toLocaleString()}
          subtitle="All registered students"
          icon={Users}
          color="bg-blue-50 text-blue-600"
        />

        <StatCard
          title="Active students"
          value={activeStudents.toLocaleString()}
          subtitle="Currently enrolled"
          icon={UserCheck}
          color="bg-emerald-50 text-emerald-600"
        />

        <StatCard
          title="Inactive students"
          value={inactiveStudents.toLocaleString()}
          subtitle="Not currently active"
          icon={UserX}
          color="bg-amber-50 text-amber-600"
        />

        <StatCard
          title="Female students"
          value={femaleStudents.toLocaleString()}
          subtitle="Female enrollment"
          icon={GraduationCap}
          color="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Enrollment summary */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">
                Student enrollment
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Current student registration overview.
              </p>
            </div>

            <span className="w-fit rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
              Academic year 2026
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-500">Male</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                {students.filter((s) => s.gender === "Male").length}
              </h3>
            </div>

            <div>
              <p className="text-xs text-slate-500">Female</p>
              <h3 className="mt-1 text-xl font-bold text-slate-900">
                {femaleStudents}
              </h3>
            </div>

            <div>
              <p className="text-xs text-slate-500">Active</p>
              <h3 className="mt-1 text-xl font-bold text-emerald-600">
                {activeStudents}
              </h3>
            </div>

            <div>
              <p className="text-xs text-slate-500">Inactive</p>
              <h3 className="mt-1 text-xl font-bold text-amber-600">
                {inactiveStudents}
              </h3>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              <BookOpen size={22} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                Class distribution
              </p>
              <p className="text-xs text-slate-500">
                Classes with registered students
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {["S1", "S2", "S3", "S4", "S5", "S6"].map((level) => {
              const count = students.filter((s) =>
                s.className.startsWith(level + " ")
              ).length;

              const percentage = totalStudents
                ? (count / totalStudents) * 100
                : 0;

              return (
                <div key={level}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="font-medium text-slate-600">
                      {level}
                    </span>
                    <span className="text-slate-500">{count}</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-500 transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Student table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-bold text-slate-900">
              All students
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              View, search and manage student records.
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
                  setCurrentPage(1);
                }}
                placeholder="Search name, admission no..."
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10"
              />
            </div>

            <button
              onClick={() => setShowFilters((previous) => !previous)}
              className={`flex items-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-semibold transition ${
                showFilters
                  ? "border-blue-200 bg-blue-50 text-blue-700"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              <Filter size={16} />
              Filters
            </button>
          </div>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="grid grid-cols-1 gap-3 border-b border-slate-100 bg-slate-50 p-5 sm:grid-cols-3">
            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Class
              </label>
              <select
                value={classFilter}
                onChange={(e) => {
                  setClassFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All classes</option>
                {classes.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Gender
              </label>
              <select
                value={genderFilter}
                onChange={(e) => {
                  setGenderFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All genders</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-600">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
                <option value="All">All statuses</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-blue-600 hover:text-blue-700"
              >
                Clear all filters
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4 font-semibold">Student</th>
                <th className="px-4 py-4 font-semibold">Admission No.</th>
                <th className="px-4 py-4 font-semibold">Class</th>
                <th className="px-4 py-4 font-semibold">Gender</th>
                <th className="px-4 py-4 font-semibold">Contact</th>
                <th className="px-4 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {loading && (
                <tr>
                  <td colSpan="7" className="px-5 py-16 text-center text-sm text-slate-500">
                    Loading students...
                  </td>
                </tr>
              )}
              {!loading && paginatedStudents.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-slate-100 transition last:border-0 hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-blue-700">
                        {student.firstName.charAt(0)}
                        {student.lastName.charAt(0)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {student.firstName} {student.lastName}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {student.email || "No email"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-xs font-medium text-slate-600">
                    {student.admissionNo}
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
                      {student.className}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {student.gender}
                  </td>

                  <td className="px-4 py-4 text-xs text-slate-500">
                    {student.phone || "Not provided"}
                  </td>

                  <td className="px-4 py-4">
                    <StatusBadge status={student.status} />
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <button
                        title="View student"
                        onClick={() => openViewModal(student)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                      >
                        <Eye size={16} />
                      </button>

                      <button
                        title="Edit student"
                        onClick={() => openEditModal(student)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-amber-50 hover:text-amber-600"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        title="Delete student"
                        onClick={() => deleteStudent(student)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && paginatedStudents.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-16 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                      <Users size={23} />
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                      No students found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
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
            <span className="font-semibold text-slate-800">
              {filteredStudents.length === 0
                ? 0
                : (currentPage - 1) * pageSize + 1}
            </span>{" "}
            to{" "}
            <span className="font-semibold text-slate-800">
              {Math.min(currentPage * pageSize, filteredStudents.length)}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-800">
              {filteredStudents.length}
            </span>{" "}
            students
          </p>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage((previous) => Math.max(1, previous - 1))
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="px-2 text-xs font-semibold text-slate-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage >= totalPages}
              onClick={() =>
                setCurrentPage((previous) =>
                  Math.min(totalPages, previous + 1)
                )
              }
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Student modal */}
      <StudentModal
        open={modalOpen}
        mode={modalMode}
        form={form}
        setForm={setForm}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
