
import React, { useState } from "react";
import {
  School, CalendarDays, Bell, ShieldCheck,
  Database, Palette, Globe, Save,
  Upload, ChevronRight, Check, Moon,
  Sun, Monitor, GraduationCap,
  RefreshCw,
  Server, HardDrive, Download, AlertTriangle
} from "lucide-react";

const sections = [
  { id: "school", label: "School Information", icon: School, group: "GENERAL" },
  { id: "academic", label: "Academic Settings", icon: GraduationCap, group: "GENERAL" },
  { id: "preferences", label: "Preferences", icon: Palette, group: "GENERAL" },
  { id: "notifications", label: "Notifications", icon: Bell, group: "COMMUNICATION" },
  { id: "security", label: "Security & Privacy", icon: ShieldCheck, group: "SYSTEM" },
  { id: "system", label: "System & Database", icon: Database, group: "SYSTEM" },
];

const initialSettings = {
  schoolName: "Sam Franco Academy",
  schoolCode: "SFA-001",
  email: "info@school.rw",
  phone: "+250 788 000 000",
  address: "Kigali, Rwanda",
  website: "https://school.rw",
  academicYear: "2026/2027",
  currentTerm: "Term III",
  startTime: "07:30",
  endTime: "17:00",
  lateAfter: "08:00",
  passingGrade: "50",
  attendanceThreshold: "75",
  language: "English",
  timezone: "Africa/Kigali",
  dateFormat: "DD/MM/YYYY",
  theme: "light",
};

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 rounded-full transition ${
        checked ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
          checked ? "left-6" : "left-1"
        }`}
      />
    </button>
  );
}

function Field({ label, value, onChange, placeholder, type = "text", ...props }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="mb-2 block text-xs font-semibold text-slate-600">
        {label}
      </label>
      <select
        value={value}
        onChange={onChange}
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500"
      >
        {options.map((option) => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </div>
  );
}

function SectionHeader({ title, description }) {
  return (
    <div className="mb-6 border-b border-slate-100 pb-5">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{description}</p>
    </div>
  );
}

function Setting() {
  const [activeSection, setActiveSection] = useState("school");
  const [settings, setSettings] = useState(initialSettings);

  const [notifications, setNotifications] = useState({
    attendance: true,
    lowAttendance: true,
    academicResults: true,
    feeReminders: true,
    systemUpdates: false,
    emailNotifications: true,
    pushNotifications: false,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    loginAlerts: true,
    sessionTimeout: true,
    auditLogs: true,
  });

  const [saved, setSaved] = useState(false);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const saveSettings = () => {
    // Replace with PUT /api/settings
    console.log({ settings, notifications, security });
    setSaved(true);
  };

  const renderSwitch = (label, description, checked, onChange) => (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case "school":
        return (
          <>
            <SectionHeader
              title="School Information"
              description="Manage your institution's profile and contact information."
            />

            <div className="mb-7 flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 sm:flex-row">
              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg">
                <School size={35} />
              </div>
              <div className="text-center sm:text-left">
                <h3 className="font-bold text-slate-800">School Logo</h3>
                <p className="mt-1 text-xs text-slate-400">Upload your institution logo.</p>
                <button type="button" className="mt-3 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100">
                  <Upload size={14} /> Upload Logo
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="School Name" value={settings.schoolName} onChange={(e) => updateSetting("schoolName", e.target.value)} />
              <Field label="School Code" value={settings.schoolCode} onChange={(e) => updateSetting("schoolCode", e.target.value)} />
              <Field label="Official Email" type="email" value={settings.email} onChange={(e) => updateSetting("email", e.target.value)} />
              <Field label="Phone Number" value={settings.phone} onChange={(e) => updateSetting("phone", e.target.value)} />
              <Field label="Physical Address" value={settings.address} onChange={(e) => updateSetting("address", e.target.value)} />
              <Field label="Website" value={settings.website} onChange={(e) => updateSetting("website", e.target.value)} />
            </div>
          </>
        );

      case "academic":
        return (
          <>
            <SectionHeader
              title="Academic Settings"
              description="Configure academic years, school terms and grading rules."
            />

            <div className="mb-6 grid gap-5 md:grid-cols-2">
              <SelectField label="Academic Year" value={settings.academicYear} onChange={(e) => updateSetting("academicYear", e.target.value)} options={["2025/2026", "2026/2027", "2027/2028"]} />
              <SelectField label="Current Term" value={settings.currentTerm} onChange={(e) => updateSetting("currentTerm", e.target.value)} options={["Term I", "Term II", "Term III"]} />
              <Field label="Passing Grade (%)" type="number" min="0" max="100" value={settings.passingGrade} onChange={(e) => updateSetting("passingGrade", e.target.value)} />
              <Field label="Minimum Attendance (%)" type="number" min="0" max="100" value={settings.attendanceThreshold} onChange={(e) => updateSetting("attendanceThreshold", e.target.value)} />
            </div>

            <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <div className="flex gap-3">
                <CalendarDays size={20} className="shrink-0 text-blue-600" />
                <div>
                  <p className="text-sm font-bold text-blue-900">Academic Calendar</p>
                  <p className="mt-1 text-xs leading-5 text-blue-700">
                    Manage term opening dates, closing dates, examination periods and holidays through the academic calendar module.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <Field label="School Opening Time" type="time" value={settings.startTime} onChange={(e) => updateSetting("startTime", e.target.value)} />
              <Field label="School Closing Time" type="time" value={settings.endTime} onChange={(e) => updateSetting("endTime", e.target.value)} />
              <Field label="Late Arrival After" type="time" value={settings.lateAfter} onChange={(e) => updateSetting("lateAfter", e.target.value)} />
            </div>
          </>
        );

      case "preferences":
        return (
          <>
            <SectionHeader
              title="System Preferences"
              description="Customize the application experience and regional settings."
            />

            <div className="grid gap-5 md:grid-cols-2">
              <SelectField label="Language" value={settings.language} onChange={(e) => updateSetting("language", e.target.value)} options={["English", "French", "Kinyarwanda"]} />
              <SelectField label="Timezone" value={settings.timezone} onChange={(e) => updateSetting("timezone", e.target.value)} options={["Africa/Kigali", "UTC", "Africa/Nairobi"]} />
              <SelectField label="Date Format" value={settings.dateFormat} onChange={(e) => updateSetting("dateFormat", e.target.value)} options={["DD/MM/YYYY", "MM/DD/YYYY", "YYYY-MM-DD"]} />
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="font-bold text-slate-900">Appearance</h3>
              <p className="mt-1 text-xs text-slate-400">Choose your preferred application theme.</p>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {[
                  { id: "light", label: "Light", icon: Sun },
                  { id: "dark", label: "Dark", icon: Moon },
                  { id: "system", label: "System", icon: Monitor },
                ].map((theme) => {
                  const Icon = theme.icon;
                  return (
                    <button
                      key={theme.id}
                      onClick={() => updateSetting("theme", theme.id)}
                      className={`flex items-center gap-3 rounded-xl border p-4 text-sm font-semibold transition ${
                        settings.theme === theme.id
                          ? "border-blue-500 bg-blue-50 text-blue-700"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={20} />
                      {theme.label}
                      {settings.theme === theme.id && <Check size={16} className="ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        );

      case "notifications":
        return (
          <>
            <SectionHeader
              title="Notification Settings"
              description="Control which events trigger notifications."
            />

            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Academic Notifications</h3>
            <div className="divide-y divide-slate-100">
              {renderSwitch("Attendance Alerts", "Receive notifications about attendance activities.", notifications.attendance, (v) => setNotifications({ ...notifications, attendance: v }))}
              {renderSwitch("Low Attendance Warnings", "Notify administrators when attendance drops below the threshold.", notifications.lowAttendance, (v) => setNotifications({ ...notifications, lowAttendance: v }))}
              {renderSwitch("Academic Results", "Receive alerts when examination results are published.", notifications.academicResults, (v) => setNotifications({ ...notifications, academicResults: v }))}
              {renderSwitch("Fee Reminders", "Receive reminders about pending school fees.", notifications.feeReminders, (v) => setNotifications({ ...notifications, feeReminders: v }))}
              {renderSwitch("System Updates", "Receive application maintenance and update notices.", notifications.systemUpdates, (v) => setNotifications({ ...notifications, systemUpdates: v }))}
            </div>

            <h3 className="mb-2 mt-8 border-t border-slate-100 pt-6 text-xs font-bold uppercase tracking-wider text-slate-400">Delivery Channels</h3>
            <div className="divide-y divide-slate-100">
              {renderSwitch("Email Notifications", "Deliver supported notifications by email.", notifications.emailNotifications, (v) => setNotifications({ ...notifications, emailNotifications: v }))}
              {renderSwitch("Push Notifications", "Receive supported in-app notifications.", notifications.pushNotifications, (v) => setNotifications({ ...notifications, pushNotifications: v }))}
            </div>
          </>
        );

      case "security":
        return (
          <>
            <SectionHeader
              title="Security & Privacy"
              description="Manage account protection and application security settings."
            />

            <div className="mb-7 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-emerald-600" size={24} />
                <div>
                  <p className="text-sm font-bold text-emerald-800">Security Configuration</p>
                  <p className="mt-1 text-xs text-emerald-700">Review your security controls and account protection settings.</p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-100">
              {renderSwitch("Two-Factor Authentication", "Require an additional verification step when signing in.", security.twoFactor, (v) => setSecurity({ ...security, twoFactor: v }))}
              {renderSwitch("Login Alerts", "Notify administrators about new login activity.", security.loginAlerts, (v) => setSecurity({ ...security, loginAlerts: v }))}
              {renderSwitch("Session Timeout", "Automatically expire inactive user sessions.", security.sessionTimeout, (v) => setSecurity({ ...security, sessionTimeout: v }))}
              {renderSwitch("Audit Logs", "Record sensitive administrative actions.", security.auditLogs, (v) => setSecurity({ ...security, auditLogs: v }))}
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="mb-4 font-bold text-slate-900">Change Administrator Password</h3>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Current Password" type="password" placeholder="Enter current password" />
                <Field label="New Password" type="password" placeholder="Enter new password" />
              </div>
              <p className="mt-3 text-xs text-slate-400">Password changes should be handled by the authenticated account API, not general settings storage.</p>
            </div>
          </>
        );

      case "system":
        return (
          <>
            <SectionHeader
              title="System & Database"
              description="Monitor application information and database maintenance."
            />

            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { label: "Application", value: "SARMS Desktop", icon: Monitor },
                { label: "Application Version", value: "1.0.0", icon: Server },
                { label: "Database", value: "PostgreSQL", icon: Database },
                { label: "Environment", value: "Production", icon: Globe },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="rounded-xl border border-slate-200 p-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-blue-50 p-2 text-blue-600"><Icon size={19} /></div>
                      <div>
                        <p className="text-xs text-slate-400">{item.label}</p>
                        <p className="mt-1 text-sm font-bold text-slate-800">{item.value}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 space-y-3">
              <h3 className="font-bold text-slate-900">Database Maintenance</h3>
              <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2 text-blue-600"><HardDrive size={20} /></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Database Backup</p>
                    <p className="mt-1 text-xs text-slate-400">Create a secure backup of school records.</p>
                  </div>
                </div>
                <button type="button" onClick={() => window.alert("Connect this action to the secure backup API.")} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                  <Download size={14} className="mr-2 inline" /> Backup Database
                </button>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-amber-50 p-2 text-amber-600"><RefreshCw size={20} /></div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">System Maintenance</p>
                    <p className="mt-1 text-xs text-slate-400">Check system status and maintenance operations.</p>
                  </div>
                </div>
                <button type="button" onClick={() => window.alert("Connect this action to the system health API.")} className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                  Check Status
                </button>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4">
                <AlertTriangle className="shrink-0 text-red-600" size={22} />
                <div>
                  <p className="text-sm font-bold text-red-800">Danger Zone</p>
                  <p className="mt-1 text-xs text-red-700">Database reset and destructive operations should only be exposed through a protected administrative workflow.</p>
                </div>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 p-4 text-slate-800 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-7">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
          <span>System</span>
          <ChevronRight size={13} />
          <span className="text-blue-600">Settings</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          System Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Configure and manage your school management system.
        </p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">

        {/* Settings sidebar */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-3 px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Configuration
            </p>
          </div>

          {["GENERAL", "COMMUNICATION", "SYSTEM"].map((group) => (
            <div key={group} className="mb-5">
              <p className="mb-2 px-3 text-[10px] font-bold tracking-widest text-slate-400">
                {group}
              </p>

              <div className="space-y-1">
                {sections.filter((section) => section.group === group).map((section) => {
                  const Icon = section.icon;
                  const active = activeSection === section.id;

                  return (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                        active
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                          : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{section.label}</span>
                      {active && <ChevronRight size={15} className="ml-auto" />}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div className="rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-blue-600">
              <ShieldCheck size={17} />
              <span className="text-xs font-bold">SARMS Security</span>
            </div>
            <p className="mt-2 text-[11px] leading-5 text-slate-500">
              Settings access should be restricted according to user roles and permissions.
            </p>
          </div>
        </aside>

        {/* Settings content */}
        <main className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">
          {renderContent()}

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">
              Changes are local until connected to the backend.
            </p>
            <div className="flex items-center gap-3">
              {saved && (
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                  <Check size={15} /> Saved locally
                </span>
              )}
              <button
                onClick={saveSettings}
                className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default Setting;
