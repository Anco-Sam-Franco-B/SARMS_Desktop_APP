
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ShieldCheck,
  ShieldAlert,
  Lock,
  KeyRound,
  Users,
  Monitor,
  Clock3,
  Search,
  CheckCircle2,
  AlertTriangle,
  Eye,
  EyeOff,
  Globe,
  Activity,
  Download,
  Settings2,
  LogOut,
  FileText,
  RefreshCw,
  Loader2,
  X,
  Ban,
  UserCheck,
  ChevronRight,
  Fingerprint,
  Server,
  ArrowUpRight,
  Laptop,
  Shield,
} from "lucide-react";

import api from "../services/api";

// ============================================================
// CONFIGURATION
// ============================================================

const DEFAULT_POLICIES = {
  max_login_attempts: 5,
  account_lockout_duration: 30,
  password_min_length: 8,
  password_require_uppercase: true,
  password_require_lowercase: true,
  password_require_numbers: true,
  password_require_symbols: false,
  session_timeout: 30,
  concurrent_sessions: 3,
  two_factor_authentication: false,
};

const POLICY_CONFIG = {
  max_login_attempts: {
    label: "Maximum login attempts",
    description: "Failed login attempts allowed before account lockout.",
    category: "Authentication",
    type: "number",
    min: 1,
    max: 20,
  },
  account_lockout_duration: {
    label: "Account lockout duration",
    description: "Duration an account remains locked after failed attempts.",
    category: "Authentication",
    type: "number",
    min: 1,
    max: 1440,
    suffix: "minutes",
  },
  password_min_length: {
    label: "Minimum password length",
    description: "Minimum number of characters required for passwords.",
    category: "Password",
    type: "number",
    min: 6,
    max: 128,
    suffix: "characters",
  },
  password_require_uppercase: {
    label: "Uppercase letters",
    description: "Require at least one uppercase character.",
    category: "Password",
    type: "boolean",
  },
  password_require_lowercase: {
    label: "Lowercase letters",
    description: "Require at least one lowercase character.",
    category: "Password",
    type: "boolean",
  },
  password_require_numbers: {
    label: "Numbers",
    description: "Require at least one numeric character.",
    category: "Password",
    type: "boolean",
  },
  password_require_symbols: {
    label: "Special characters",
    description: "Require at least one special character.",
    category: "Password",
    type: "boolean",
  },
  session_timeout: {
    label: "Session timeout",
    description: "Automatically expire inactive sessions.",
    category: "Session",
    type: "number",
    min: 1,
    max: 1440,
    suffix: "minutes",
  },
  concurrent_sessions: {
    label: "Concurrent sessions",
    description: "Maximum active sessions allowed per user.",
    category: "Session",
    type: "number",
    min: 1,
    max: 20,
  },
  two_factor_authentication: {
    label: "Two-factor authentication",
    description: "Require an additional verification step during login.",
    category: "Authentication",
    type: "boolean",
  },
};

const TABS = [
  { id: "overview", label: "Overview", icon: ShieldCheck },
  { id: "users", label: "User access", icon: Users },
  { id: "sessions", label: "Sessions", icon: Monitor },
  { id: "policies", label: "Security policies", icon: Settings2 },
  { id: "logs", label: "Audit logs", icon: FileText },
];

// ============================================================
// HELPERS
// ============================================================

const cn = (...classes) => classes.filter(Boolean).join(" ");

function extractData(response) {
  return response?.data?.data ?? response?.data ?? {};
}

function extractCollection(response, key) {
  const data = extractData(response);

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];

  return [];
}

function getFullName(user) {
  return (
    user?.full_name ||
    user?.name ||
    [user?.first_name, user?.last_name].filter(Boolean).join(" ") ||
    "Unknown user"
  );
}

function normalizeStatus(status) {
  const value = String(status ?? "").toLowerCase();

  if (["active", "enabled", "verified"].includes(value)) return "active";
  if (["suspended", "blocked", "disabled", "inactive"].includes(value))
    return "suspended";
  if (["pending", "invited"].includes(value)) return "pending";
  if (["revoked", "expired"].includes(value)) return value;

  return value || "unknown";
}

function mapUser(user) {
  return {
    ...user,
    name: getFullName(user),
    email: user.email ?? "No email",
    status: normalizeStatus(user.status ?? user.account_status),
    roles: Array.isArray(user.roles)
      ? user.roles
      : user.role
        ? [user.role]
        : [],
    lastLogin: user.last_login_at ?? user.last_login ?? null,
  };
}

function mapSession(session) {
  return {
    ...session,
    user:
      session.full_name ??
      session.user_name ??
      session.name ??
      session.email ??
      "Unknown user",
    email: session.email ?? "",
    device:
      session.device_name ??
      session.device ??
      session.browser_name ??
      session.browser ??
      "Unknown device",
    browser: session.browser_name ?? session.browser ?? "Unknown",
    ip: session.ip_address ?? session.ip ?? "Unknown",
    location: session.location ?? "Unknown",
    lastActivity:
      session.last_activity ??
      session.last_used_at ??
      session.created_at ??
      null,
    status: normalizeStatus(session.status),
    current: Boolean(session.current),
  };
}

function mapLog(log) {
  return {
    ...log,
    action: log.action ?? log.event ?? "Unknown action",
    user: log.actor_name ?? log.user_name ?? log.user ?? "System",
    description: log.description ?? log.detail ?? log.message ?? "",
    date: log.created_at ?? log.date ?? null,
    severity: String(log.severity ?? log.type ?? "info").toLowerCase(),
    ip: log.ip_address ?? log.ip ?? "Unknown",
  };
}

function mapPolicyRows(rows) {
  const values = { ...DEFAULT_POLICIES };
  const ids = {};

  rows.forEach((policy) => {
    const key = policy.policy_key ?? policy.key;

    if (!key || !(key in DEFAULT_POLICIES)) return;

    ids[key] = policy.id;

    let value = policy.policy_value;

    if (value && typeof value === "object" && "value" in value) {
      value = value.value;
    }

    if (value !== undefined && value !== null) {
      values[key] =
        typeof DEFAULT_POLICIES[key] === "boolean"
          ? value === true || value === "true" || value === 1
          : Number(value);
    }
  });

  return { values, ids };
}

function formatDate(value) {
  if (!value) return "Never";

  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "Unknown"
    : date.toLocaleString();
}

function getInitials(name) {
  return String(name || "U")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

// ============================================================
// REUSABLE COMPONENTS
// ============================================================

function StatusBadge({ status }) {
  const value = normalizeStatus(status);

  const styles = {
    active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    suspended: "bg-red-50 text-red-700 ring-red-600/20",
    pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
    revoked: "bg-red-50 text-red-700 ring-red-600/20",
    expired: "bg-slate-100 text-slate-600 ring-slate-500/20",
    unknown: "bg-slate-100 text-slate-600 ring-slate-500/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold capitalize ring-1 ring-inset",
        styles[value] || styles.unknown
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}

function SectionCard({ title, description, action, children, className }) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm",
        className
      )}
    >
      {(title || action) && (
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center">
          <div>
            {title && (
              <h2 className="text-sm font-bold text-slate-900">{title}</h2>
            )}
            {description && (
              <p className="mt-1 text-xs text-slate-500">{description}</p>
            )}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

function StatCard({ title, value, description, icon: Icon, color, trend }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
  };

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">{description}</p>
        </div>

        <div className={cn("rounded-xl p-3", colors[color])}>
          <Icon size={21} />
        </div>
      </div>

      {trend && (
        <div className="mt-4 flex items-center gap-1 text-xs font-medium text-emerald-600">
          <ArrowUpRight size={14} />
          {trend}
        </div>
      )}
    </div>
  );
}

function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
      <div className="rounded-2xl bg-slate-100 p-4 text-slate-400">
        <Icon size={28} />
      </div>
      <h3 className="mt-4 text-sm font-semibold text-slate-800">{title}</h3>
      <p className="mt-1 max-w-sm text-xs leading-5 text-slate-500">
        {description}
      </p>
    </div>
  );
}

function Toggle({ checked, onChange, disabled = false }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
        checked ? "bg-blue-600" : "bg-slate-300",
        disabled && "cursor-not-allowed opacity-50"
      )}
    >
      <span
        className={cn(
          "h-4 w-4 rounded-full bg-white shadow-sm transition-transform",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );
}

function SearchInput({ value, onChange, placeholder }) {
  return (
    <div className="relative">
      <Search
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
      />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
      />
    </div>
  );
}

// ============================================================
// MAIN SECURITY COMPONENT
// ============================================================

export default function Security() {
  const [activeTab, setActiveTab] = useState("overview");

  const [users, setUsers] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [logs, setLogs] = useState([]);
  const [roles, setRoles] = useState([]);

  const [policies, setPolicies] = useState(DEFAULT_POLICIES);
  const [policyIds, setPolicyIds] = useState({});

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [notification, setNotification] = useState(null);
  const [errors, setErrors] = useState([]);

  const [passwordModal, setPasswordModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const notify = useCallback((message, type = "success") => {
    setNotification({ message, type });
    window.setTimeout(() => setNotification(null), 4000);
  }, []);

  // ----------------------------------------------------------
  // DATA FETCHING
  // ----------------------------------------------------------

  const fetchData = useCallback(async () => {
    const results = await Promise.allSettled([
      api.get("/security/users"),
      api.get("/security/sessions"),
      api.get("/security/audit-logs?limit=50"),
      api.get("/security/policies"),
      api.get("/roles"),
    ]);

    const [userResult, sessionResult, logResult, policyResult, roleResult] =
      results;

    const nextErrors = [];

    if (userResult.status === "fulfilled") {
      setUsers(extractCollection(userResult.value, "users").map(mapUser));
    } else {
      nextErrors.push("Users could not be loaded.");
    }

    if (sessionResult.status === "fulfilled") {
      setSessions(
        extractCollection(sessionResult.value, "sessions").map(mapSession)
      );
    } else {
      nextErrors.push("Sessions could not be loaded.");
    }

    if (logResult.status === "fulfilled") {
      setLogs(extractCollection(logResult.value, "logs").map(mapLog));
    } else {
      nextErrors.push("Audit logs could not be loaded.");
    }

    if (policyResult.status === "fulfilled") {
      const result = mapPolicyRows(
        extractCollection(policyResult.value, "policies")
      );
      setPolicies(result.values);
      setPolicyIds(result.ids);
    } else {
      nextErrors.push("Security policies could not be loaded.");
    }

    if (roleResult.status === "fulfilled") {
      setRoles(extractCollection(roleResult.value, "roles"));
    } else {
      nextErrors.push("Roles could not be loaded.");
    }

    setErrors(nextErrors);
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => {
    const timer = setTimeout(fetchData, 0);

    return () => clearTimeout(timer);
  }, [fetchData]);

  // ----------------------------------------------------------
  // DERIVED VALUES
  // ----------------------------------------------------------

  const activeUsers = users.filter((u) => u.status === "active").length;
  const suspendedUsers = users.filter((u) => u.status === "suspended").length;
  const activeSessions = sessions.filter((s) => s.status === "active").length;

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const term = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term);

      const names = user.roles.map((role) =>
        String(typeof role === "object" ? role.name : role).toLowerCase()
      );

      return (
        matchesSearch &&
        (roleFilter === "all" || names.includes(roleFilter.toLowerCase())) &&
        (statusFilter === "all" || user.status === statusFilter)
      );
    });
  }, [users, search, roleFilter, statusFilter]);

  const filteredSessions = useMemo(() => {
    const term = search.toLowerCase();

    return sessions.filter(
      (s) =>
        s.user.toLowerCase().includes(term) ||
        s.email.toLowerCase().includes(term) ||
        s.ip.toLowerCase().includes(term)
    );
  }, [sessions, search]);

  const filteredLogs = useMemo(() => {
    const term = search.toLowerCase();

    return logs.filter(
      (l) =>
        l.action.toLowerCase().includes(term) ||
        l.user.toLowerCase().includes(term) ||
        l.description.toLowerCase().includes(term)
    );
  }, [logs, search]);

  // ----------------------------------------------------------
  // USER MANAGEMENT
  // ----------------------------------------------------------

  const toggleUserStatus = async (user) => {
    const nextStatus =
      user.status === "active" ? "suspended" : "active";

    if (!window.confirm(`Are you sure you want to ${nextStatus} ${user.name}?`))
      return;

    try {
      await api.patch(`/security/users/${user.id}/status`, {
        status: nextStatus,
      });

      setUsers((current) =>
        current.map((item) =>
          item.id === user.id ? { ...item, status: nextStatus } : item
        )
      );

      notify(`User ${nextStatus} successfully.`);
    } catch (error) {
      notify(
        error.response?.data?.message || "Unable to update user status.",
        "error"
      );
    }
  };

  // ----------------------------------------------------------
  // SESSION MANAGEMENT
  // ----------------------------------------------------------

  const revokeSession = async (session) => {
    if (session.current) {
      notify("You cannot revoke your current session here.", "error");
      return;
    }

    if (!window.confirm(`Revoke the session for ${session.user}?`)) return;

    try {
      await api.delete(`/security/sessions/${session.id}`);

      setSessions((current) =>
        current.map((item) =>
          item.id === session.id
            ? { ...item, status: "revoked" }
            : item
        )
      );

      notify("Session revoked successfully.");
    } catch (error) {
      notify(
        error.response?.data?.message || "Unable to revoke session.",
        "error"
      );
    }
  };

  // ----------------------------------------------------------
  // POLICY MANAGEMENT
  // ----------------------------------------------------------

  const updatePolicy = (key, value) => {
    setPolicies((current) => ({ ...current, [key]: value }));
  };

  const savePolicies = async () => {
    const missing = Object.keys(DEFAULT_POLICIES).filter(
      (key) => !policyIds[key]
    );

    if (missing.length) {
      notify(`Missing policy records: ${missing.join(", ")}`, "error");
      return;
    }

    setSaving(true);

    try {
      await Promise.all(
        Object.entries(policies).map(([key, value]) =>
          api.patch(`/security/policies/${policyIds[key]}`, {
            policy_value: value,
            is_enabled: true,
          })
        )
      );

      notify("Security policies saved successfully.");
      await fetchData();
    } catch (error) {
      notify(
        error.response?.data?.message || "Unable to save security policies.",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  // ----------------------------------------------------------
  // PASSWORD MANAGEMENT
  // ----------------------------------------------------------

  const changePassword = async (event) => {
    event.preventDefault();

    if (passwords.newPassword !== passwords.confirmPassword) {
      notify("Passwords do not match.", "error");
      return;
    }

    if (passwords.newPassword.length < 8) {
      notify("Password must contain at least 8 characters.", "error");
      return;
    }

    try {
      await api.post("/security/change-password", {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });

      setPasswordModal(false);
      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      notify("Password changed successfully.");
    } catch (error) {
      notify(
        error.response?.data?.message || "Unable to change password.",
        "error"
      );
    }
  };

  // ----------------------------------------------------------
  // EXPORT
  // ----------------------------------------------------------

  const exportLogs = () => {
    if (!logs.length) {
      notify("There are no audit logs to export.", "error");
      return;
    }

    const headers = [
      "Action",
      "User",
      "Description",
      "Severity",
      "IP Address",
      "Date",
    ];

    const rows = logs.map((log) => [
      log.action,
      log.user,
      log.description,
      log.severity,
      log.ip,
      formatDate(log.date),
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `sarms-security-audit-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    link.click();
    URL.revokeObjectURL(url);

    notify("Audit logs exported.");
  };

  // ----------------------------------------------------------
  // PAGE TITLES
  // ----------------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center gap-3 bg-slate-50">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <Loader2 className="animate-spin text-blue-600" size={30} />
        </div>
        <p className="text-sm font-medium text-slate-500">
          Loading security center...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-6 bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* ================================================== */}
      {/* HEADER */}
      {/* ================================================== */}

      <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Administration</span>
            <ChevronRight size={13} />
            <span className="text-blue-600">Security Center</span>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-200">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Security Center
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Monitor and manage your system security.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRefreshing(true);
              fetchData();
            }}
            disabled={refreshing}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={16}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            type="button"
            onClick={() => setPasswordModal(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <KeyRound size={16} />
            Change password
          </button>
        </div>
      </header>

      {/* ================================================== */}
      {/* SECURITY STATUS BANNER */}
      {/* ================================================== */}

      <div className="relative overflow-hidden rounded-xl border border-emerald-200 bg-white shadow-sm">
        <div className="absolute bottom-0 left-0 top-0 w-1 bg-emerald-500" />

        <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
              <ShieldCheck size={24} />
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-sm font-bold text-slate-900">
                  Security monitoring enabled
                </h2>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                  Monitoring
                </span>
              </div>

              <p className="mt-1 max-w-2xl text-xs leading-5 text-slate-500">
                Review account access, active sessions, authentication
                requirements, and system audit activity from one place.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-slate-600">
              Security services
            </span>
            <span className="text-xs font-bold text-emerald-600">Active</span>
          </div>
        </div>
      </div>

      {/* ================================================== */}
      {/* NOTIFICATIONS */}
      {/* ================================================== */}

      {notification && (
        <div
          className={cn(
            "flex items-center justify-between gap-3 rounded-xl border p-4 text-sm",
            notification.type === "error"
              ? "border-red-200 bg-red-50 text-red-700"
              : "border-emerald-200 bg-emerald-50 text-emerald-700"
          )}
        >
          <div className="flex items-center gap-2">
            {notification.type === "error" ? (
              <AlertTriangle size={18} />
            ) : (
              <CheckCircle2 size={18} />
            )}
            {notification.message}
          </div>

          <button type="button" onClick={() => setNotification(null)}>
            <X size={17} />
          </button>
        </div>
      )}

      {errors.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex gap-3">
            <AlertTriangle size={19} className="shrink-0 text-amber-600" />
            <div>
              <p className="text-sm font-semibold text-amber-900">
                Some security information could not be loaded.
              </p>
              <ul className="mt-1 list-inside list-disc text-xs text-amber-800">
                {errors.map((error) => (
                  <li key={error}>{error}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* STATISTICS */}
      {/* ================================================== */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total users"
          value={users.length}
          description="Registered system accounts"
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Active users"
          value={activeUsers}
          description="Accounts with active status"
          icon={UserCheck}
          color="emerald"
        />
        <StatCard
          title="Active sessions"
          value={activeSessions}
          description="Currently active sessions"
          icon={Monitor}
          color="violet"
        />
        <StatCard
          title="Suspended accounts"
          value={suspendedUsers}
          description="Accounts with restricted access"
          icon={ShieldAlert}
          color="amber"
        />
      </div>

      {/* ================================================== */}
      {/* TABS */}
      {/* ================================================== */}

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-1.5 shadow-sm">
        <nav className="flex min-w-max gap-1" aria-label="Security sections">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setSearch("");
                }}
                className={cn(
                  "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition sm:text-sm",
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                )}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* ================================================== */}
      {/* OVERVIEW */}
      {/* ================================================== */}

      {activeTab === "overview" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

            {/* SECURITY CONFIGURATION */}

            <SectionCard
              title="Security configuration"
              description="Current authentication and password controls."
              className="xl:col-span-2"
              action={
                <button
                  onClick={() => setActiveTab("policies")}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                >
                  Manage settings
                </button>
              }
            >
              <div className="grid gap-3 p-5 sm:grid-cols-2">
                {[
                  {
                    label: "Two-factor authentication",
                    value: policies.two_factor_authentication,
                    icon: Fingerprint,
                  },
                  {
                    label: "Uppercase requirement",
                    value: policies.password_require_uppercase,
                    icon: KeyRound,
                  },
                  {
                    label: "Lowercase requirement",
                    value: policies.password_require_lowercase,
                    icon: Lock,
                  },
                  {
                    label: "Number requirement",
                    value: policies.password_require_numbers,
                    icon: Shield,
                  },
                  {
                    label: "Special characters",
                    value: policies.password_require_symbols,
                    icon: KeyRound,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 p-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-white p-2 text-slate-500 shadow-sm">
                          <Icon size={16} />
                        </div>
                        <span className="text-xs font-semibold text-slate-700">
                          {item.label}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "rounded-full px-2 py-1 text-[10px] font-bold",
                          item.value
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-slate-200 text-slate-500"
                        )}
                      >
                        {item.value ? "ON" : "OFF"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            {/* QUICK ACTIONS */}

            <SectionCard
              title="Quick actions"
              description="Frequently used security operations."
            >
              <div className="space-y-1 p-3">
                {[
                  {
                    label: "Manage user access",
                    description: "Review system accounts",
                    icon: Users,
                    color: "text-blue-600 bg-blue-50",
                    tab: "users",
                  },
                  {
                    label: "Review sessions",
                    description: "Manage connected devices",
                    icon: Monitor,
                    color: "text-violet-600 bg-violet-50",
                    tab: "sessions",
                  },
                  {
                    label: "Security policies",
                    description: "Configure protection rules",
                    icon: Settings2,
                    color: "text-amber-600 bg-amber-50",
                    tab: "policies",
                  },
                  {
                    label: "Audit activity",
                    description: "Review system events",
                    icon: FileText,
                    color: "text-emerald-600 bg-emerald-50",
                    tab: "logs",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.tab}
                      onClick={() => setActiveTab(item.tab)}
                      className="flex w-full items-center gap-3 rounded-lg p-3 text-left transition hover:bg-slate-50"
                    >
                      <div className={cn("rounded-lg p-2.5", item.color)}>
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-800">
                          {item.label}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {item.description}
                        </p>
                      </div>
                      <ChevronRight size={16} className="text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </SectionCard>
          </div>

          {/* ACTIVITY AND ACCOUNT SUMMARY */}

          <div className="grid gap-6 xl:grid-cols-3">
            <SectionCard
              title="Recent security activity"
              description="Latest events recorded by the system."
              className="xl:col-span-2"
              action={
                <button
                  onClick={() => setActiveTab("logs")}
                  className="text-xs font-semibold text-blue-600"
                >
                  View all
                </button>
              }
            >
              {logs.length === 0 ? (
                <EmptyState
                  icon={Activity}
                  title="No recent activity"
                  description="Recorded security events will appear here."
                />
              ) : (
                <div className="divide-y divide-slate-100">
                  {logs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className="flex items-start gap-3 px-5 py-4 transition hover:bg-slate-50/70"
                    >
                      <div className="mt-0.5 rounded-lg bg-blue-50 p-2 text-blue-600">
                        <Activity size={16} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-800">
                          {log.action}
                        </p>
                        <p className="mt-1 truncate text-xs text-slate-500">
                          {log.user} · {log.description}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="text-[10px] text-slate-400">
                          {formatDate(log.date)}
                        </p>
                        <div className="mt-1">
                          <StatusBadge status={log.severity} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </SectionCard>

            <SectionCard
              title="Account summary"
              description="Current account statistics."
            >
              <div className="space-y-5 p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-600">
                      Active accounts
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {users.length
                        ? Math.round((activeUsers / users.length) * 100)
                        : 0}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{
                        width: `${
                          users.length
                            ? (activeUsers / users.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-600">
                      Suspended accounts
                    </span>
                    <span className="text-xs font-bold text-slate-900">
                      {users.length
                        ? Math.round((suspendedUsers / users.length) * 100)
                        : 0}%
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-red-400 transition-all"
                      style={{
                        width: `${
                          users.length
                            ? (suspendedUsers / users.length) * 100
                            : 0
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      Roles
                    </p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {roles.length}
                    </p>
                  </div>
                  <div className="rounded-lg bg-slate-50 p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      Audit events
                    </p>
                    <p className="mt-1 text-xl font-bold text-slate-900">
                      {logs.length}
                    </p>
                  </div>
                </div>
              </div>
            </SectionCard>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* USER ACCESS */}
      {/* ================================================== */}

      {activeTab === "users" && (
        <SectionCard
          title="User access management"
          description="Review user accounts, roles, and account status."
          action={
            <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
              {filteredUsers.length} users
            </span>
          }
        >
          <div className="grid gap-3 border-b border-slate-100 p-5 md:grid-cols-3">
            <SearchInput
              value={search}
              onChange={setSearch}
              placeholder="Search name or email..."
            />

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="all">All roles</option>
              {roles.map((role) => {
                const name = typeof role === "object" ? role.name : role;
                return (
                  <option key={role.id ?? name} value={name}>
                    {name}
                  </option>
                );
              })}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="all">All statuses</option>
              <option value="active">Active</option>
              <option value="suspended">Suspended</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          {filteredUsers.length === 0 ? (
            <EmptyState
              icon={Users}
              title="No users found"
              description="Try adjusting your search or filters."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-bold">User account</th>
                    <th className="px-5 py-4 font-bold">Assigned roles</th>
                    <th className="px-5 py-4 font-bold">Status</th>
                    <th className="px-5 py-4 font-bold">Last login</th>
                    <th className="px-5 py-4 text-right font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((user) => (
                    <tr
                      key={user.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-700">
                            {getInitials(user.name)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800">
                              {user.name}
                            </p>
                            <p className="mt-1 text-[11px] text-slate-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex flex-wrap gap-1.5">
                          {user.roles.length ? (
                            user.roles.map((role, index) => {
                              const name =
                                typeof role === "object" ? role.name : role;
                              return (
                                <span
                                  key={`${name}-${index}`}
                                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[10px] font-semibold capitalize text-slate-600"
                                >
                                  {name}
                                </span>
                              );
                            })
                          ) : (
                            <span className="text-xs text-slate-400">
                              No role
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={user.status} />
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500">
                        {formatDate(user.lastLogin)}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => toggleUserStatus(user)}
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition",
                            user.status === "active"
                              ? "bg-red-50 text-red-700 hover:bg-red-100"
                              : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                          )}
                        >
                          {user.status === "active" ? (
                            <>
                              <Ban size={14} /> Suspend
                            </>
                          ) : (
                            <>
                              <CheckCircle2 size={14} /> Activate
                            </>
                          )}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
            Showing {filteredUsers.length} of {users.length} accounts
          </div>
        </SectionCard>
      )}

      {/* ================================================== */}
      {/* SESSIONS */}
      {/* ================================================== */}

      {activeTab === "sessions" && (
        <SectionCard
          title="Active sessions"
          description="Monitor connected devices and manage user sessions."
          action={
            <div className="flex items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-xs font-semibold text-violet-700">
              <Monitor size={15} />
              {activeSessions} active
            </div>
          }
        >
          <div className="border-b border-slate-100 p-5">
            <div className="max-w-sm">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search sessions..."
              />
            </div>
          </div>

          {filteredSessions.length === 0 ? (
            <EmptyState
              icon={Monitor}
              title="No sessions found"
              description="No matching sessions are available."
            />
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredSessions.map((session) => (
                <div
                  key={session.id}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50/60 lg:flex-row lg:items-center"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
                      <Laptop size={22} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-slate-800">
                          {session.user}
                        </p>
                        {session.current && (
                          <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700">
                            Current device
                          </span>
                        )}
                      </div>

                      <p className="mt-1 text-xs text-slate-500">
                        {session.email}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-500">
                        <span className="flex items-center gap-1.5">
                          <Monitor size={13} />
                          {session.device}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Globe size={13} />
                          {session.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Server size={13} />
                          {session.ip}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Clock3 size={13} />
                          {formatDate(session.lastActivity)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 lg:justify-end">
                    <StatusBadge status={session.status} />
                    <button
                      type="button"
                      disabled={
                        session.current || session.status === "revoked"
                      }
                      onClick={() => revokeSession(session)}
                      className="inline-flex items-center gap-2 rounded-lg border border-red-100 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <LogOut size={14} />
                      Revoke session
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </SectionCard>
      )}

      {/* ================================================== */}
      {/* SECURITY POLICIES */}
      {/* ================================================== */}

      {activeTab === "policies" && (
        <div className="space-y-5">
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 shrink-0 text-blue-600" size={21} />
              <div>
                <h3 className="text-sm font-bold text-blue-900">
                  Security policy management
                </h3>
                <p className="mt-1 text-xs leading-5 text-blue-800">
                  Configure password requirements, authentication controls,
                  and session management rules for the system.
                </p>
              </div>
            </div>
          </div>

          {["Authentication", "Password", "Session"].map((category) => {
            const entries = Object.entries(POLICY_CONFIG).filter(
              ([, config]) => config.category === category
            );

            return (
              <SectionCard
                key={category}
                title={`${category} settings`}
                description={`Configure ${category.toLowerCase()} protection rules.`}
              >
                <div className="divide-y divide-slate-100">
                  {entries.map(([key, config]) => (
                    <div
                      key={key}
                      className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="text-xs font-bold text-slate-800">
                          {config.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {config.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-3 sm:min-w-44 sm:justify-end">
                        {config.type === "boolean" ? (
                          <>
                            <span className="text-xs font-medium text-slate-500">
                              {policies[key] ? "Enabled" : "Disabled"}
                            </span>
                            <Toggle
                              checked={Boolean(policies[key])}
                              onChange={(value) => updatePolicy(key, value)}
                            />
                          </>
                        ) : (
                          <>
                            <input
                              type="number"
                              min={config.min}
                              max={config.max}
                              value={policies[key]}
                              onChange={(e) =>
                                updatePolicy(key, Number(e.target.value))
                              }
                              className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                            />
                            {config.suffix && (
                              <span className="text-xs text-slate-400">
                                {config.suffix}
                              </span>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </SectionCard>
            );
          })}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => {
                setRefreshing(true);
                fetchData();
              }}
              disabled={saving}
              className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
            >
              Discard changes
            </button>
            <button
              type="button"
              onClick={savePolicies}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? (
                <Loader2 size={15} className="animate-spin" />
              ) : (
                <CheckCircle2 size={15} />
              )}
              {saving ? "Saving..." : "Save policies"}
            </button>
          </div>
        </div>
      )}

      {/* ================================================== */}
      {/* AUDIT LOGS */}
      {/* ================================================== */}

      {activeTab === "logs" && (
        <SectionCard
          title="Security audit logs"
          description="Review recorded authentication and system security events."
          action={
            <button
              onClick={exportLogs}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <Download size={15} />
              Export CSV
            </button>
          }
        >
          <div className="border-b border-slate-100 p-5">
            <div className="max-w-sm">
              <SearchInput
                value={search}
                onChange={setSearch}
                placeholder="Search audit events..."
              />
            </div>
          </div>

          {filteredLogs.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No audit events found"
              description="There are no matching audit records."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left text-sm">
                <thead className="bg-slate-50 text-[10px] uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4 font-bold">Event</th>
                    <th className="px-5 py-4 font-bold">User</th>
                    <th className="px-5 py-4 font-bold">Description</th>
                    <th className="px-5 py-4 font-bold">IP address</th>
                    <th className="px-5 py-4 font-bold">Severity</th>
                    <th className="px-5 py-4 font-bold">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLogs.map((log) => (
                    <tr key={log.id} className="transition hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                            <Activity size={15} />
                          </div>
                          <span className="text-xs font-bold text-slate-800">
                            {log.action}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-700">
                        {log.user}
                      </td>
                      <td className="max-w-xs px-5 py-4 text-xs text-slate-500">
                        <p className="line-clamp-2">
                          {log.description || "No description"}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-500">
                        {log.ip}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={log.severity} />
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                        {formatDate(log.date)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-400">
            Showing {filteredLogs.length} of {logs.length} audit records
          </div>
        </SectionCard>
      )}

      {/* ================================================== */}
      {/* CHANGE PASSWORD MODAL */}
      {/* ================================================== */}

      {passwordModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setPasswordModal(false);
            }
          }}
        >
          <div className="w-full max-w-md overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                  <Lock size={21} />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-slate-900">
                    Change password
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Update your account credentials.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPasswordModal(false)}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={changePassword} className="space-y-4 p-5">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Current password
                </label>
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={passwords.currentPassword}
                  onChange={(e) =>
                    setPasswords((p) => ({
                      ...p,
                      currentPassword: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="Enter current password"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  New password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={passwords.newPassword}
                    onChange={(e) =>
                      setPasswords((p) => ({
                        ...p,
                        newPassword: e.target.value,
                      }))
                    }
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 pr-11 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    placeholder="Enter new password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff size={17} />
                    ) : (
                      <Eye size={17} />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                  Confirm new password
                </label>
                <input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={passwords.confirmPassword}
                  onChange={(e) =>
                    setPasswords((p) => ({
                      ...p,
                      confirmPassword: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder="Confirm new password"
                />
              </div>

              <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setPasswordModal(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                >
                  Update password
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
