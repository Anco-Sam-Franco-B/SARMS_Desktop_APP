
import React, { useMemo, useState } from "react";
import {
  CalendarDays, Search, Download, Printer, Users,
  UserCheck, UserX, Clock, CheckCircle2,
  MoreHorizontal, ChevronLeft, ChevronRight,
  ClipboardCheck, Save, X
} from "lucide-react";

const initialStudents = [
  { id: "ST001", name: "Jean Claude", className: "S3 A", gender: "Male", status: "Present", time: "07:42", remark: "" },
  { id: "ST002", name: "Alice Uwase", className: "S3 A", gender: "Female", status: "Present", time: "07:45", remark: "" },
  { id: "ST003", name: "Patrick Niyonzima", className: "S3 A", gender: "Male", status: "Absent", time: "-", remark: "No notification" },
  { id: "ST004", name: "Diane Mukamana", className: "S3 A", gender: "Female", status: "Late", time: "08:25", remark: "Transport delay" },
  { id: "ST005", name: "Eric Habimana", className: "S3 A", gender: "Male", status: "Present", time: "07:50", remark: "" },
  { id: "ST006", name: "Grace Ingabire", className: "S3 A", gender: "Female", status: "Present", time: "07:48", remark: "" },
  { id: "ST007", name: "David Mugisha", className: "S3 A", gender: "Male", status: "Excused", time: "-", remark: "Medical appointment" },
  { id: "ST008", name: "Emmanuel Bosco", className: "S3 A", gender: "Male", status: "Present", time: "07:55", remark: "" },
  { id: "ST009", name: "Olivia Uwera", className: "S3 A", gender: "Female", status: "Present", time: "07:39", remark: "" },
  { id: "ST010", name: "Samuel Patrick", className: "S3 A", gender: "Male", status: "Absent", time: "-", remark: "No notification" },
  { id: "ST011", name: "Esther Alice", className: "S3 B", gender: "Female", status: "Present", time: "07:41", remark: "" },
  { id: "ST012", name: "Kevin Eric", className: "S3 B", gender: "Male", status: "Late", time: "08:15", remark: "Late arrival" },
];

const statusConfig = {
  Present: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Absent: "bg-red-50 text-red-700 border-red-200",
  Late: "bg-amber-50 text-amber-700 border-amber-200",
  Excused: "bg-blue-50 text-blue-700 border-blue-200",
};

const statusOptions = ["Present", "Absent", "Late", "Excused"];

function Attendance() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedClass, setSelectedClass] = useState("S3 A");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [editingStudent, setEditingStudent] = useState(null);
  const [remark, setRemark] = useState("");
  const [saved, setSaved] = useState(false);

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesClass =
        selectedClass === "All Classes" || student.className === selectedClass;

      const query = search.toLowerCase();
      const matchesSearch =
        student.name.toLowerCase().includes(query) ||
        student.id.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesClass && matchesSearch && matchesStatus;
    });
  }, [students, selectedClass, search, statusFilter]);

  const classStudents = students.filter(
    (student) =>
      selectedClass === "All Classes" || student.className === selectedClass
  );

  const total = classStudents.length;
  const present = classStudents.filter((s) => s.status === "Present").length;
  const absent = classStudents.filter((s) => s.status === "Absent").length;
  const late = classStudents.filter((s) => s.status === "Late").length;
  const excused = classStudents.filter((s) => s.status === "Excused").length;
  const attendanceRate = total
    ? (((present + late) / total) * 100).toFixed(1)
    : "0.0";

  const updateStatus = (id, status) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id ? { ...student, status } : student
      )
    );
    setSaved(false);
  };

  const markAllPresent = () => {
    setStudents((prev) =>
      prev.map((student) =>
        selectedClass === "All Classes" || student.className === selectedClass
          ? { ...student, status: "Present" }
          : student
      )
    );
    setSaved(false);
  };

  const markAllAbsent = () => {
    setStudents((prev) =>
      prev.map((student) =>
        selectedClass === "All Classes" || student.className === selectedClass
          ? { ...student, status: "Absent" }
          : student
      )
    );
    setSaved(false);
  };

  const openRemark = (student) => {
    setEditingStudent(student);
    setRemark(student.remark || "");
  };

  const saveRemark = () => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === editingStudent.id
          ? { ...student, remark }
          : student
      )
    );
    setEditingStudent(null);
    setSaved(false);
  };

  const saveAttendance = () => {
    // Replace with POST /api/attendance/bulk
    console.log({
      date: selectedDate,
      className: selectedClass,
      records: classStudents,
    });
    setSaved(true);
  };

  const exportCSV = () => {
    const headers = ["Student ID", "Student Name", "Class", "Status", "Time", "Remark"];
    const rows = filteredStudents.map((s) => [
      s.id, s.name, s.className, s.status, s.time, s.remark
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const url = URL.createObjectURL(
      new Blob([csv], { type: "text/csv;charset=utf-8;" })
    );

    const link = document.createElement("a");
    link.href = url;
    link.download = `attendance-${selectedDate}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const changeDate = (amount) => {
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + amount);
    setSelectedDate(date.toISOString().slice(0, 10));
    setSaved(false);
  };

  const stats = [
    { label: "Total Students", value: total, icon: Users, color: "blue" },
    { label: "Present", value: present, icon: UserCheck, color: "emerald" },
    { label: "Absent", value: absent, icon: UserX, color: "red" },
    { label: "Late Arrivals", value: late, icon: Clock, color: "amber" },
  ];

  const statColors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 p-4 text-slate-800 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Academics</span>
            <ChevronRight size={13} />
            <span className="text-blue-600">Attendance</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Attendance Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Record, monitor and manage daily student attendance.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            <Printer size={16} /> Print
          </button>
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            <Download size={16} /> Export CSV
          </button>
          <button
            onClick={saveAttendance}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
          >
            {saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
            {saved ? "Saved (Demo)" : "Save Attendance"}
          </button>
        </div>
      </div>

      {/* Date and class selection */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 p-1">
            <button onClick={() => changeDate(-1)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <ChevronLeft size={17} />
            </button>
            <div className="flex items-center gap-2 px-1">
              <CalendarDays size={17} className="text-blue-600" />
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  setSaved(false);
                }}
                className="w-36 bg-transparent text-sm font-semibold outline-none"
              />
            </div>
            <button onClick={() => changeDate(1)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <ChevronRight size={17} />
            </button>
          </div>

          <button
            onClick={() => setSelectedDate(new Date().toISOString().slice(0, 10))}
            className="rounded-xl bg-blue-50 px-3 py-2.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
          >
            Today
          </button>

          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option>S3 A</option>
            <option>S3 B</option>
            <option>S4 A</option>
            <option>S4 B</option>
            <option>S5 MPC</option>
            <option>S6 MPC</option>
            <option>All Classes</option>
          </select>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="rounded-lg bg-slate-100 px-3 py-2 font-semibold text-slate-600">
            Academic Year 2026/2027
          </span>
          <span className="rounded-lg bg-blue-50 px-3 py-2 font-semibold text-blue-700">
            Term III
          </span>
        </div>
      </div>

      {/* Statistics */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">{item.value}</h3>
                </div>
                <div className={`rounded-xl p-3 ${statColors[item.color]}`}>
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attendance rate */}
      <div className="mb-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">Daily Attendance Overview</h2>
              <p className="mt-1 text-xs text-slate-400">Attendance distribution for the selected class</p>
            </div>
            <span className="text-2xl font-bold text-emerald-600">{attendanceRate}%</span>
          </div>

          <div className="mt-5 h-3 overflow-hidden rounded-full bg-slate-100">
            <div className="flex h-full w-full">
              <div style={{ width: `${total ? present / total * 100 : 0}%` }} className="bg-emerald-500" />
              <div style={{ width: `${total ? late / total * 100 : 0}%` }} className="bg-amber-400" />
              <div style={{ width: `${total ? absent / total * 100 : 0}%` }} className="bg-red-500" />
              <div style={{ width: `${total ? excused / total * 100 : 0}%` }} className="bg-blue-500" />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            {[
              ["Present", present, "bg-emerald-500"],
              ["Late", late, "bg-amber-400"],
              ["Absent", absent, "bg-red-500"],
              ["Excused", excused, "bg-blue-500"],
            ].map(([label, value, color]) => (
              <div key={label} className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                <span className="text-xs text-slate-500">{label}</span>
                <span className="text-xs font-bold text-slate-800">{value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="text-blue-600" size={20} />
            <h2 className="font-bold text-slate-900">Attendance Status</h2>
          </div>
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Attendance rate</span>
              <span className="font-bold text-emerald-600">{attendanceRate}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Excused students</span>
              <span className="font-bold text-slate-800">{excused}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">Unexcused absences</span>
              <span className="font-bold text-red-600">{absent}</span>
            </div>
            <div className="border-t border-slate-100 pt-3 text-xs text-slate-400">
              Demo data · Not yet synchronized with the server.
            </div>
          </div>
        </div>
      </div>

      {/* Attendance table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 xl:flex-row xl:items-center">
          <div>
            <h2 className="font-bold text-slate-900">Student Attendance Records</h2>
            <p className="mt-1 text-xs text-slate-400">
              Mark and update attendance for each student.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-52"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option>All</option>
              {statusOptions.map((status) => <option key={status}>{status}</option>)}
            </select>

            <button
              onClick={markAllPresent}
              className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
            >
              Mark All Present
            </button>
            <button
              onClick={markAllAbsent}
              className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              Mark All Absent
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Class</th>
                <th className="px-5 py-4">Arrival Time</th>
                <th className="px-5 py-4">Attendance Status</th>
                <th className="px-5 py-4">Remark</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="transition hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-sm font-bold text-blue-600">
                        {student.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-800">{student.name}</p>
                        <p className="mt-1 text-xs text-slate-400">{student.id}</p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-slate-600">{student.className}</td>

                  <td className="px-5 py-4 text-slate-600">{student.time}</td>

                  <td className="px-5 py-4">
                    <select
                      value={student.status}
                      onChange={(e) => updateStatus(student.id, e.target.value)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold outline-none ${statusConfig[student.status]}`}
                    >
                      {statusOptions.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </td>

                  <td className="max-w-[180px] truncate px-5 py-4 text-xs text-slate-500">
                    {student.remark || "—"}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openRemark(student)}
                      className="rounded-lg p-2 text-slate-400 hover:bg-blue-50 hover:text-blue-600"
                      title="Edit remark"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="p-12 text-center text-sm text-slate-400">
                    No student attendance records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-xs text-slate-400 sm:flex-row">
          <span>Showing {filteredStudents.length} of {total} students</span>
          <span>Attendance date: {selectedDate}</span>
        </div>
      </div>

      {/* Remark modal */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-bold text-slate-900">Attendance Remark</h2>
                <p className="mt-1 text-xs text-slate-400">{editingStudent.name}</p>
              </div>
              <button onClick={() => setEditingStudent(null)} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100">
                <X size={19} />
              </button>
            </div>
            <div className="p-5">
              <label className="mb-2 block text-xs font-semibold text-slate-600">Reason / Remark</label>
              <textarea
                rows={4}
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="Enter an attendance remark..."
                className="w-full resize-none rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-blue-500"
              />
              <div className="mt-4 flex justify-end gap-2">
                <button onClick={() => setEditingStudent(null)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600">Cancel</button>
                <button onClick={saveRemark} className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">Save Remark</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Attendance;
