
import React, { useMemo, useState } from "react";
import {
  CalendarDays, ChevronRight, Plus,
  Search, Printer,
  MapPin, BookOpen,
  X, Edit3, Trash2, GraduationCap, Users,
  LayoutGrid, List
} from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const timeSlots = [
  "08:00 - 09:00",
  "09:00 - 10:00",
  "10:00 - 11:00",
  "11:00 - 12:00",
  "12:00 - 13:00",
  "13:00 - 14:00",
  "14:00 - 15:00",
  "15:00 - 16:00",
];

const initialLessons = [
  { id: 1, day: "Monday", time: 0, subject: "Mathematics", teacher: "Mr. Patrick", room: "Room 101", className: "S3 A", color: "blue" },
  { id: 2, day: "Monday", time: 1, subject: "English", teacher: "Mrs. Alice", room: "Room 102", className: "S3 A", color: "purple" },
  { id: 3, day: "Monday", time: 3, subject: "Biology", teacher: "Mr. James", room: "Lab 01", className: "S3 A", color: "green" },
  { id: 4, day: "Tuesday", time: 0, subject: "Physics", teacher: "Mr. Eric", room: "Lab 02", className: "S3 A", color: "orange" },
  { id: 5, day: "Tuesday", time: 2, subject: "Chemistry", teacher: "Mrs. Diane", room: "Lab 01", className: "S3 A", color: "green" },
  { id: 6, day: "Tuesday", time: 4, subject: "Geography", teacher: "Mr. David", room: "Room 104", className: "S3 A", color: "yellow" },
  { id: 7, day: "Wednesday", time: 0, subject: "English", teacher: "Mrs. Alice", room: "Room 102", className: "S3 A", color: "purple" },
  { id: 8, day: "Wednesday", time: 2, subject: "Mathematics", teacher: "Mr. Patrick", room: "Room 101", className: "S3 A", color: "blue" },
  { id: 9, day: "Wednesday", time: 5, subject: "History", teacher: "Mr. David", room: "Room 103", className: "S3 A", color: "orange" },
  { id: 10, day: "Thursday", time: 0, subject: "Biology", teacher: "Mr. James", room: "Lab 01", className: "S3 A", color: "green" },
  { id: 11, day: "Thursday", time: 2, subject: "Physics", teacher: "Mr. Eric", room: "Lab 02", className: "S3 A", color: "orange" },
  { id: 12, day: "Thursday", time: 4, subject: "Mathematics", teacher: "Mr. Patrick", room: "Room 101", className: "S3 A", color: "blue" },
  { id: 13, day: "Friday", time: 0, subject: "Chemistry", teacher: "Mrs. Diane", room: "Lab 01", className: "S3 A", color: "green" },
  { id: 14, day: "Friday", time: 2, subject: "English", teacher: "Mrs. Alice", room: "Room 102", className: "S3 A", color: "purple" },
  { id: 15, day: "Friday", time: 5, subject: "Geography", teacher: "Mr. David", room: "Room 104", className: "S3 A", color: "yellow" },
  { id: 16, day: "Saturday", time: 0, subject: "Mathematics", teacher: "Mr. Patrick", room: "Room 101", className: "S3 A", color: "blue" },
];

const colors = {
  blue: "bg-blue-50 border-blue-200 text-blue-700",
  purple: "bg-purple-50 border-purple-200 text-purple-700",
  green: "bg-emerald-50 border-emerald-200 text-emerald-700",
  orange: "bg-orange-50 border-orange-200 text-orange-700",
  yellow: "bg-amber-50 border-amber-200 text-amber-700",
};

const emptyForm = {
  day: "Monday",
  time: 0,
  subject: "",
  teacher: "",
  room: "",
  className: "S3 A",
  color: "blue",
};

function Timetable() {
  const [lessons, setLessons] = useState(initialLessons);
  const [selectedClass, setSelectedClass] = useState("S3 A");
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [view, setView] = useState("week");

  const filteredLessons = useMemo(() => {
    return lessons.filter((lesson) => {
      const matchesClass =
        selectedClass === "All Classes" || lesson.className === selectedClass;

      const query = search.toLowerCase();
      const matchesSearch =
        !query ||
        lesson.subject.toLowerCase().includes(query) ||
        lesson.teacher.toLowerCase().includes(query) ||
        lesson.room.toLowerCase().includes(query);

      return matchesClass && matchesSearch;
    });
  }, [lessons, selectedClass, search]);

  const openAddModal = () => {
    setEditingId(null);
    setForm({ ...emptyForm, className: selectedClass === "All Classes" ? "S3 A" : selectedClass });
    setModal(true);
  };

  const openEditModal = (lesson) => {
    setEditingId(lesson.id);
    setForm({ ...lesson });
    setModal(true);
  };

  const saveLesson = (e) => {
    e.preventDefault();

    if (editingId) {
      setLessons((prev) =>
        prev.map((lesson) =>
          lesson.id === editingId ? { ...form, id: editingId, time: Number(form.time) } : lesson
        )
      );
    } else {
      setLessons((prev) => [
        ...prev,
        { ...form, id: Date.now(), time: Number(form.time) },
      ]);
    }

    setModal(false);
    setForm(emptyForm);
  };

  const deleteLesson = (id) => {
    if (window.confirm("Are you sure you want to delete this lesson?")) {
      setLessons((prev) => prev.filter((lesson) => lesson.id !== id));
    }
  };

  const getLesson = (day, time) =>
    filteredLessons.find((lesson) => lesson.day === day && lesson.time === time);

  const totalLessons = filteredLessons.length;
  const uniqueTeachers = new Set(filteredLessons.map((l) => l.teacher)).size;
  const uniqueSubjects = new Set(filteredLessons.map((l) => l.subject)).size;

  return (
    <div className="min-h-screen w-full bg-slate-50 p-4 text-slate-800 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Academics</span>
            <ChevronRight size={13} />
            <span className="text-blue-600">Timetable</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Timetable Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage class schedules, lessons, teachers and classroom allocation.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
          >
            <Printer size={16} /> Print
          </button>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
          >
            <Plus size={17} /> Add Lesson
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Lessons", value: totalLessons, icon: BookOpen, color: "blue" },
          { label: "Active Teachers", value: uniqueTeachers, icon: Users, color: "purple" },
          { label: "Subjects Scheduled", value: uniqueSubjects, icon: GraduationCap, color: "emerald" },
          { label: "School Days", value: days.length, icon: CalendarDays, color: "orange" },
        ].map((item) => {
          const Icon = item.icon;
          const styles = {
            blue: "bg-blue-50 text-blue-600",
            purple: "bg-purple-50 text-purple-600",
            emerald: "bg-emerald-50 text-emerald-600",
            orange: "bg-orange-50 text-orange-600",
          };

          return (
            <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <h3 className="mt-2 text-2xl font-bold text-slate-900">{item.value}</h3>
                </div>
                <div className={`rounded-xl p-3 ${styles[item.color]}`}>
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative">
            <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-8 text-sm outline-none focus:border-blue-500 sm:w-44"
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

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search subject, teacher..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 sm:w-64"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-slate-400">2026 / 2027</span>
          <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
            Term III
          </span>
          <div className="ml-auto flex rounded-xl border border-slate-200 p-1">
            <button
              onClick={() => setView("week")}
              className={`rounded-lg p-2 ${view === "week" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-100"}`}
              title="Weekly view"
            >
              <LayoutGrid size={17} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`rounded-lg p-2 ${view === "list" ? "bg-blue-600 text-white" : "text-slate-400 hover:bg-slate-100"}`}
              title="List view"
            >
              <List size={17} />
            </button>
          </div>
        </div>
      </div>

      {/* Timetable */}
      {view === "week" ? (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">Weekly Schedule</h2>
              <p className="mt-1 text-xs text-slate-400">Monday – Saturday · 08:00 – 16:00</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-500" /> Mathematics
              <span className="h-2.5 w-2.5 rounded-full bg-purple-500" /> Languages
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Sciences
            </div>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[1000px]">
              <div className="grid grid-cols-[110px_repeat(6,minmax(0,1fr))] border-b border-slate-100 bg-slate-50">
                <div className="p-4 text-xs font-semibold uppercase text-slate-400">Time</div>
                {days.map((day) => (
                  <div key={day} className="border-l border-slate-100 p-4 text-center">
                    <p className="text-sm font-bold text-slate-800">{day}</p>
                  </div>
                ))}
              </div>

              {timeSlots.map((slot, timeIndex) => (
                <div
                  key={slot}
                  className="grid min-h-[105px] grid-cols-[110px_repeat(6,minmax(0,1fr))] border-b border-slate-100 last:border-0"
                >
                  <div className="flex flex-col justify-start gap-1 p-3 pt-5">
                    <span className="text-xs font-bold text-slate-700">{slot.split(" - ")[0]}</span>
                    <span className="text-[10px] text-slate-400">{slot.split(" - ")[1]}</span>
                  </div>

                  {days.map((day) => {
                    const lesson = getLesson(day, timeIndex);

                    return (
                      <div key={day} className="group relative border-l border-slate-100 p-1.5">
                        {lesson ? (
                          <div className={`relative h-full min-h-[88px] rounded-xl border p-2.5 ${colors[lesson.color] || colors.blue}`}>
                            <div className="mb-1 flex items-start justify-between gap-1">
                              <span className="line-clamp-2 text-xs font-bold">{lesson.subject}</span>
                              <div className="flex shrink-0 gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
                                <button
                                  onClick={() => openEditModal(lesson)}
                                  className="rounded bg-white/70 p-1 hover:bg-white"
                                  title="Edit lesson"
                                >
                                  <Edit3 size={12} />
                                </button>
                                <button
                                  onClick={() => deleteLesson(lesson.id)}
                                  className="rounded bg-white/70 p-1 text-red-600 hover:bg-white"
                                  title="Delete lesson"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>
                            <p className="truncate text-[10px] opacity-80">{lesson.teacher}</p>
                            <div className="mt-2 flex items-center gap-1 text-[10px] opacity-75">
                              <MapPin size={10} /> {lesson.room}
                            </div>
                            <span className="mt-1 inline-block rounded bg-white/60 px-1.5 py-0.5 text-[9px] font-bold">
                              {lesson.className}
                            </span>
                          </div>
                        ) : (
                          <button
                            onClick={() => {
                              setForm({ ...emptyForm, day, time: timeIndex, className: selectedClass === "All Classes" ? "S3 A" : selectedClass });
                              setEditingId(null);
                              setModal(true);
                            }}
                            className="flex h-full min-h-[88px] w-full items-center justify-center rounded-xl text-slate-200 opacity-0 transition hover:bg-blue-50 hover:text-blue-500 group-hover:opacity-100"
                            title={`Add lesson on ${day}`}
                          >
                            <Plus size={20} />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Day / Time</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Teacher</th>
                  <th className="px-5 py-4">Class / Room</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLessons.map((lesson) => (
                  <tr key={lesson.id} className="hover:bg-slate-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold">{lesson.day}</p>
                      <p className="mt-1 text-xs text-slate-400">{timeSlots[lesson.time]}</p>
                    </td>
                    <td className="px-5 py-4 font-semibold">{lesson.subject}</td>
                    <td className="px-5 py-4">{lesson.teacher}</td>
                    <td className="px-5 py-4">
                      <p>{lesson.className}</p>
                      <p className="mt-1 text-xs text-slate-400">{lesson.room}</p>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => openEditModal(lesson)} className="mr-2 rounded-lg p-2 text-blue-600 hover:bg-blue-50"><Edit3 size={16} /></button>
                      <button onClick={() => deleteLesson(lesson.id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50"><Trash2 size={16} /></button>
                    </td>
                  </tr>
                ))}
                {filteredLessons.length === 0 && (
                  <tr><td colSpan="5" className="p-10 text-center text-slate-400">No lessons found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {editingId ? "Edit Lesson" : "Add New Lesson"}
                </h2>
                <p className="mt-1 text-xs text-slate-400">Enter the lesson schedule details.</p>
              </div>
              <button onClick={() => setModal(false)} className="rounded-xl p-2 text-slate-400 hover:bg-slate-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={saveLesson} className="space-y-4 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">Day</label>
                  <select value={form.day} onChange={(e) => setForm({ ...form, day: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500">
                    {days.map((day) => <option key={day}>{day}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">Time Slot</label>
                  <select value={form.time} onChange={(e) => setForm({ ...form, time: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500">
                    {timeSlots.map((slot, i) => <option key={slot} value={i}>{slot}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">Subject</label>
                  <input required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="e.g. Mathematics" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">Teacher</label>
                  <input required value={form.teacher} onChange={(e) => setForm({ ...form, teacher: e.target.value })} placeholder="Teacher name" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">Class</label>
                  <input required value={form.className} onChange={(e) => setForm({ ...form, className: e.target.value })} placeholder="e.g. S3 A" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
                <div>
                  <label className="mb-2 block text-xs font-semibold text-slate-600">Classroom</label>
                  <input required value={form.room} onChange={(e) => setForm({ ...form, room: e.target.value })} placeholder="e.g. Room 101" className="w-full rounded-xl border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500" />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-xs font-semibold text-slate-600">Subject Color</label>
                <div className="flex gap-3">
                  {Object.keys(colors).map((color) => (
                    <button
                      type="button"
                      key={color}
                      onClick={() => setForm({ ...form, color })}
                      className={`h-8 w-8 rounded-full border-2 ${colors[color].split(" ")[0]} ${form.color === color ? "ring-2 ring-blue-500 ring-offset-2" : "border-transparent"}`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button type="button" onClick={() => setModal(false)} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Cancel</button>
                <button type="submit" className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
                  {editingId ? "Save Changes" : "Add Lesson"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Timetable;
