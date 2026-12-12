
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ShieldCheck,
  Shield,
  KeyRound,
  Plus,
  Search,
  RefreshCw,
  Edit3,
  Trash2,
  X,
  Check,
  CheckCircle2,
  AlertCircle,
  Users,
  LockKeyhole,
  Settings2,
  ChevronRight,
  LayoutGrid,
  Loader2,
  Save,
  SearchX,
  Fingerprint,
} from "lucide-react";

import api from "../services/api";

// ======================================================
// HELPERS
// ======================================================

const extractData = (response) =>
  response?.data?.data ?? response?.data ?? [];

const extractCollection = (response, key) => {
  const data = extractData(response);

  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];

  return [];
};

const formatName = (value = "") =>
  String(value)
    .replace(/[._-]/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  error?.message ||
  "Something went wrong. Please try again.";

const StatCard = ({ title, value, icon: Icon, description }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <h3 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </h3>
        <p className="mt-1 text-xs text-slate-400">{description}</p>
      </div>
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
        <Icon size={23} />
      </div>
    </div>
  </div>
);

const EmptyState = ({ title, description }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
      <SearchX size={30} />
    </div>
    <h3 className="mt-5 font-semibold text-slate-800">{title}</h3>
    <p className="mt-2 max-w-sm text-sm text-slate-500">{description}</p>
  </div>
);

const Modal = ({ title, subtitle, children, onClose, busy = false }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
    onMouseDown={(event) => {
      if (event.target === event.currentTarget && !busy) {
        onClose();
      }
    }}
  >
    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl">
      <div className="flex items-start justify-between border-b border-slate-100 p-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
        </div>
        <button
          onClick={onClose}
          disabled={busy}
          className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <X size={20} />
        </button>
      </div>
      <div className="p-6">{children}</div>
    </div>
  </div>
);

const InputField = ({
  label,
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
}) => (
  <div>
    <label className="mb-2 block text-sm font-semibold text-slate-700">
      {label}
      {required && <span className="ml-1 text-red-500">*</span>}
    </label>
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      required={required}
      disabled={disabled}
      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10 disabled:opacity-60"
    />
  </div>
);

// ======================================================
// MAIN PAGE
// ======================================================

export default function RolePermissionManagement() {
  const [activeTab, setActiveTab] = useState("roles");

  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [selectedModule, setSelectedModule] = useState("all");
  const [permissionSearch, setPermissionSearch] = useState("");

  const [modal, setModal] = useState(null);
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedPermission, setSelectedPermission] = useState(null);
  const [selectedPermissionIds, setSelectedPermissionIds] = useState([]);

  const [form, setForm] = useState({
    name: "",
    module: "",
    description: "",
  });

  const [notification, setNotification] = useState(null);

  // ====================================================
  // NOTIFICATIONS
  // ====================================================

  const notify = useCallback((message, type = "success") => {
    setNotification({ message, type });

    window.setTimeout(() => {
      setNotification(null);
    }, 3500);
  }, []);

  // ====================================================
  // FETCH DATA
  // ====================================================

  const fetchData = useCallback(async () => {
    try {
      const [rolesResponse, permissionsResponse] = await Promise.all([
        api.get("/roles"),
        api.get("/permissions"),
      ]);

      setRoles(extractCollection(rolesResponse, "roles"));
      setPermissions(
        extractCollection(permissionsResponse, "permissions")
      );
    } catch (error) {
      console.error("Role permission loading error:", error);
      notify(getErrorMessage(error), "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [notify]);

  useEffect(() => {
    const timer = setTimeout(fetchData, 0);

    return () => clearTimeout(timer);
  }, [fetchData]);

  // ====================================================
  // STATISTICS
  // ====================================================

  const totalUsers = useMemo(
    () =>
      roles.reduce(
        (total, role) => total + Number(role.user_count || 0),
        0
      ),
    [roles]
  );

  const modules = useMemo(
    () =>
      [...new Set(
        permissions.map((permission) => permission.module).filter(Boolean)
      )].sort(),
    [permissions]
  );

  // ====================================================
  // FILTERING
  // ====================================================

  const filteredRoles = useMemo(() => {
    const term = search.toLowerCase().trim();

    return roles.filter((role) =>
      `${role.name} ${role.description || ""}`
        .toLowerCase()
        .includes(term)
    );
  }, [roles, search]);

  const filteredPermissions = useMemo(() => {
    const term = search.toLowerCase().trim();

    return permissions.filter((permission) => {
      const matchesSearch =
        `${permission.name} ${permission.module} ${permission.description || ""}`
          .toLowerCase()
          .includes(term);

      const matchesModule =
        selectedModule === "all" ||
        permission.module === selectedModule;

      return matchesSearch && matchesModule;
    });
  }, [permissions, search, selectedModule]);

  const groupedPermissions = useMemo(() => {
    return filteredPermissions.reduce((groups, permission) => {
      const module = permission.module || "general";

      if (!groups[module]) groups[module] = [];

      groups[module].push(permission);

      return groups;
    }, {});
  }, [filteredPermissions]);

  const selectablePermissions = useMemo(() => {
    const term = permissionSearch.toLowerCase().trim();

    return permissions.filter((permission) =>
      `${permission.name} ${permission.module} ${permission.description || ""}`
        .toLowerCase()
        .includes(term)
    );
  }, [permissions, permissionSearch]);

  const groupedAssignmentPermissions = useMemo(() => {
    return selectablePermissions.reduce((groups, permission) => {
      const module = permission.module || "general";

      if (!groups[module]) groups[module] = [];

      groups[module].push(permission);

      return groups;
    }, {});
  }, [selectablePermissions]);

  // ====================================================
  // FORM HANDLING
  // ====================================================

  const resetForm = () => {
    setForm({
      name: "",
      module: "",
      description: "",
    });
  };

  const closeModal = () => {
    if (saving) return;

    setModal(null);
    setSelectedRole(null);
    setSelectedPermission(null);
    setSelectedPermissionIds([]);
    setPermissionSearch("");
    resetForm();
  };

  const openCreateRole = () => {
    resetForm();
    setModal("create-role");
  };

  const openEditRole = (role) => {
    setSelectedRole(role);

    setForm({
      name: role.name || "",
      module: "",
      description: role.description || "",
    });

    setModal("edit-role");
  };

  const openCreatePermission = () => {
    resetForm();
    setModal("create-permission");
  };

  const openEditPermission = (permission) => {
    setSelectedPermission(permission);

    setForm({
      name: permission.name || "",
      module: permission.module || "",
      description: permission.description || "",
    });

    setModal("edit-permission");
  };

  // ====================================================
  // CREATE ROLE
  // ====================================================

  const handleCreateRole = async (event) => {
    event.preventDefault();

    if (!form.name.trim()) {
      return notify("Role name is required.", "error");
    }

    try {
      setSaving(true);

      await api.post("/roles", {
        name: form.name.trim().toLowerCase().replace(/\s+/g, "_"),
        description: form.description.trim(),
      });

      notify("Role created successfully.");

      setModal(null);
      resetForm();

      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  // ====================================================
  // UPDATE ROLE
  // ====================================================

  const handleUpdateRole = async (event) => {
    event.preventDefault();

    if (!selectedRole) return;

    try {
      setSaving(true);

      await api.patch(`/roles/${selectedRole.id}`, {
        name: form.name.trim(),
        description: form.description.trim(),
      });

      notify("Role updated successfully.");

      setModal(null);
      setSelectedRole(null);
      resetForm();

      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  // ====================================================
  // DELETE ROLE
  // ====================================================

  const handleDeleteRole = async (role) => {
    if (role.is_system) {
      return notify("System roles cannot be deleted.", "error");
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete the "${role.name}" role?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/roles/${role.id}`);

      notify("Role deleted successfully.");
      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  };

  // ====================================================
  // CREATE PERMISSION
  // ====================================================

  const handleCreatePermission = async (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.module.trim()) {
      return notify("Permission name and module are required.", "error");
    }

    try {
      setSaving(true);

      await api.post("/permissions", {
        name: form.name.trim().toLowerCase(),
        module: form.module.trim().toLowerCase(),
        description: form.description.trim(),
      });

      notify("Permission created successfully.");

      setModal(null);
      resetForm();

      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  // ====================================================
  // UPDATE PERMISSION
  // ====================================================

  const handleUpdatePermission = async (event) => {
    event.preventDefault();

    if (!selectedPermission) return;

    try {
      setSaving(true);

      await api.patch(
        `/permissions/${selectedPermission.id}`,
        {
          name: form.name.trim(),
          module: form.module.trim().toLowerCase(),
          description: form.description.trim(),
        }
      );

      notify("Permission updated successfully.");

      setModal(null);
      setSelectedPermission(null);
      resetForm();

      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  // ====================================================
  // DELETE PERMISSION
  // ====================================================

  const handleDeletePermission = async (permission) => {
    const confirmed = window.confirm(
      `Delete permission "${permission.name}"? It may also be removed from assigned roles.`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/permissions/${permission.id}`);

      notify("Permission deleted successfully.");
      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    }
  };

  // ====================================================
  // ROLE PERMISSION MANAGEMENT
  // ====================================================

  const openRolePermissions = async (role) => {
    try {
      setSelectedRole(role);
      setSaving(true);
      setPermissionSearch("");

      const response = await api.get(
        `/roles/${role.id}/permissions`
      );

      const assignedPermissions = extractCollection(
        response,
        "permissions"
      );

      setSelectedPermissionIds(
        assignedPermissions.map((permission) => permission.id)
      );

      setModal("role-permissions");
    } catch (error) {
      setSelectedRole(null);
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  const togglePermission = (permissionId) => {
    setSelectedPermissionIds((previous) =>
      previous.includes(permissionId)
        ? previous.filter((id) => id !== permissionId)
        : [...previous, permissionId]
    );
  };

  const toggleModule = (items) => {
    const ids = items.map((permission) => permission.id);

    const allSelected = ids.every((id) =>
      selectedPermissionIds.includes(id)
    );

    setSelectedPermissionIds((previous) =>
      allSelected
        ? previous.filter((id) => !ids.includes(id))
        : [...new Set([...previous, ...ids])]
    );
  };

  const handleSaveRolePermissions = async () => {
    if (!selectedRole) return;

    try {
      setSaving(true);

      await api.put(
        `/roles/${selectedRole.id}/permissions`,
        {
          permissionIds: selectedPermissionIds,
        }
      );

      notify("Role permissions updated successfully.");

      setModal(null);
      setSelectedRole(null);
      setSelectedPermissionIds([]);

      await fetchData();
    } catch (error) {
      notify(getErrorMessage(error), "error");
    } finally {
      setSaving(false);
    }
  };

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <div className="min-h-screen space-y-7 bg-slate-50/70 p-4 sm:p-6 lg:p-8">

      {/* NOTIFICATION */}
      {notification && (
        <div
          className={`fixed right-5 top-5 z-[70] flex max-w-sm items-center gap-3 rounded-xl border p-4 shadow-xl ${
            notification.type === "error"
              ? "border-red-200 bg-white text-red-700"
              : "border-emerald-200 bg-white text-emerald-700"
          }`}
        >
          {notification.type === "error" ? (
            <AlertCircle size={21} />
          ) : (
            <CheckCircle2 size={21} />
          )}

          <p className="text-sm font-semibold">
            {notification.message}
          </p>

          <button
            onClick={() => setNotification(null)}
            className="ml-2"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-5 xl:flex-row xl:items-center">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-gray-400 ">
            <Settings2 size={15}  />
            System Administration
            <ChevronRight size={13} />
            <span className="text-indigo-600 font-bold">Security</span>
            
          </div>
          <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shadow-blue-200">
              <ShieldCheck size={25} />
          </div>
          <div>
                      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Roles & Permissions
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Control system access, manage user roles, and define
            permissions across your SRAMS platform.
          </p>
          </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setRefreshing(true);
              fetchData();
            }}
            disabled={refreshing}
             className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:opacity-50"
          >
            <RefreshCw
              size={17}
              className={refreshing ? "animate-spin" : ""}
            />
            Refresh
          </button>

          <button
            onClick={
              activeTab === "roles"
                ? openCreateRole
                : openCreatePermission
            }
           className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={18} />
            {activeTab === "roles"
              ? "Create Role"
              : "Add Permission"}
          </button>
        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Roles"
          value={roles.length}
          description="Registered system roles"
          icon={ShieldCheck}
        />

        <StatCard
          title="Total Permissions"
          value={permissions.length}
          description="Available access controls"
          icon={KeyRound}
        />

        <StatCard
          title="Permission Modules"
          value={modules.length}
          description="Organized functional groups"
          icon={LayoutGrid}
        />

        <StatCard
          title="Role Assignments"
          value={totalUsers}
          description="Total user-role assignments"
          icon={Users}
        />
      </div>

      {/* MAIN PANEL */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* TABS */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex w-full gap-2 sm:w-auto">
            <button
              onClick={() => {
                setActiveTab("roles");
                setSearch("");
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                activeTab === "roles"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <Shield size={17} />
              Roles
              <span className="rounded-md bg-white/15 px-2 py-0.5 text-xs">
                {roles.length}
              </span>
            </button>

            <button
              onClick={() => {
                setActiveTab("permissions");
                setSearch("");
              }}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition sm:text-sm ${
                activeTab === "permissions"
                  ? "bg-blue-600 text-white shadow-sm"
                  :"text-slate-500 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              <KeyRound size={17} />
              Permissions
              <span className="rounded-md bg-black/5 px-2 py-0.5 text-xs">
                {permissions.length}
              </span>
            </button>
          </div>

          {/* SEARCH */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 sm:w-64">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder={
                  activeTab === "roles"
                    ? "Search roles..."
                    : "Search permissions..."
                }
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            {activeTab === "permissions" && (
              <select
                value={selectedModule}
                onChange={(event) =>
                  setSelectedModule(event.target.value)
                }
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:border-indigo-500"
              >
                <option value="all">All Modules</option>

                {modules.map((module) => (
                  <option key={module} value={module}>
                    {formatName(module)}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>

        {/* CONTENT */}
        <div className="p-4 sm:p-6">

          {loading ? (
            <div className="flex min-h-72 flex-col items-center justify-center gap-3">
              <Loader2
                size={34}
                className="animate-spin text-indigo-600"
              />
              <p className="text-sm text-slate-500">
                Loading access management...
              </p>
            </div>
          ) : (
            <>
              {/* ROLES TAB */}
              {activeTab === "roles" && (
                <div className="overflow-x-auto">
                  {filteredRoles.length === 0 ? (
                    <EmptyState
                      title="No roles found"
                      description="Try another search or create a new system role."
                    />
                  ) : (
                    <table className="w-full min-w-[750px] text-left">
                      <thead>
                        <tr className="border-b border-slate-100 text-xs uppercase tracking-wider text-slate-400">
                          <th className="px-4 py-4 font-semibold">Role</th>
                          <th className="px-4 py-4 font-semibold">Type</th>
                          <th className="px-4 py-4 font-semibold">Permissions</th>
                          <th className="px-4 py-4 font-semibold">Users</th>
                          <th className="px-4 py-4 text-right font-semibold">Actions</th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-slate-100">
                        {filteredRoles.map((role) => (
                          <tr
                            key={role.id}
                            className="transition hover:bg-slate-50/80"
                          >
                            <td className="px-4 py-5">
                              <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                  <ShieldCheck size={21} />
                                </div>

                                <div>
                                  <p className="font-bold text-slate-800">
                                    {formatName(role.name)}
                                  </p>

                                  <p className="mt-1 max-w-xs truncate text-xs text-slate-400">
                                    {role.description || "No description provided"}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="px-4 py-5">
                              {role.is_system ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700">
                                  <LockKeyhole size={12} />
                                  System
                                </span>
                              ) : (
                                <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                  Custom
                                </span>
                              )}
                            </td>

                            <td className="px-4 py-5">
                              <span className="inline-flex items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-bold text-emerald-700">
                                <KeyRound size={15} />
                                {role.permissions?.length || 0}
                              </span>
                            </td>

                            <td className="px-4 py-5">
                              <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600">
                                <Users size={16} className="text-slate-400" />
                                {role.user_count || 0}
                              </span>
                            </td>

                            <td className="px-4 py-5">
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  onClick={() => openRolePermissions(role)}
                                  title="Manage permissions"
                                  className="rounded-lg border border-indigo-100 bg-indigo-50 p-2.5 text-indigo-600 transition hover:bg-indigo-100"
                                >
                                  <KeyRound size={16} />
                                </button>

                                <button
                                  onClick={() => openEditRole(role)}
                                  title="Edit role"
                                  className="rounded-lg border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                                >
                                  <Edit3 size={16} />
                                </button>

                                <button
                                  onClick={() => handleDeleteRole(role)}
                                  disabled={role.is_system}
                                  title={
                                    role.is_system
                                      ? "System roles cannot be deleted"
                                      : "Delete role"
                                  }
                                  className="rounded-lg border border-red-100 p-2.5 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-30"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}

              {/* PERMISSIONS TAB */}
              {activeTab === "permissions" && (
                <div className="space-y-8">
                  {Object.keys(groupedPermissions).length === 0 ? (
                    <EmptyState
                      title="No permissions found"
                      description="Try another search or create a new permission."
                    />
                  ) : (
                    Object.entries(groupedPermissions).map(
                      ([module, items]) => (
                        <div key={module}>
                          <div className="mb-4 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                                <LayoutGrid size={19} />
                              </div>

                              <div>
                                <h3 className="font-bold text-slate-800">
                                  {formatName(module)}
                                </h3>

                                <p className="text-xs text-slate-400">
                                  {items.length} permissions
                                </p>
                              </div>
                            </div>

                            <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-500">
                              {module}
                            </span>
                          </div>

                          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                            {items.map((permission) => (
                              <div
                                key={permission.id}
                                className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:shadow-md hover:shadow-indigo-500/5"
                              >
                                <div className="flex min-w-0 items-start gap-3">
                                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                    <KeyRound size={17} />
                                  </div>

                                  <div className="min-w-0">
                                    <p className="break-all text-sm font-bold text-slate-800">
                                      {permission.name}
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-slate-400">
                                      {permission.description || "No description"}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex shrink-0 flex-col gap-1 opacity-70 transition group-hover:opacity-100">
                                  <button
                                    onClick={() => openEditPermission(permission)}
                                    title="Edit permission"
                                    className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                                  >
                                    <Edit3 size={15} />
                                  </button>

                                  <button
                                    onClick={() => handleDeletePermission(permission)}
                                    title="Delete permission"
                                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600"
                                  >
                                    <Trash2 size={15} />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )
                    )
                  )}
                </div>
              )}
            </>
          )}
        </div>

        {/* FOOTER */}
        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 bg-slate-50/70 px-6 py-4 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>SRAMS Security & Access Management</p>

          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Role-based access control
          </div>
        </div>
      </div>

      {/* =================================================
          CREATE ROLE MODAL
      ================================================= */}

      {modal === "create-role" && (
        <Modal
          title="Create New Role"
          subtitle="Define a new role for your school management system."
          onClose={closeModal}
          busy={saving}
        >
          <form onSubmit={handleCreateRole} className="space-y-5">
            <InputField
              label="Role Name"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="e.g. librarian"
              required
            />

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>

              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                rows={3}
                placeholder="Describe the responsibilities of this role..."
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <div className="flex gap-3">
                <ShieldCheck className="shrink-0 text-indigo-600" size={20} />

                <p className="text-xs leading-5 text-indigo-800">
                  New roles start without permissions. Assign permissions
                  after creating the role.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Plus size={17} />
                )}
                Create Role
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* =================================================
          EDIT ROLE MODAL
      ================================================= */}

      {modal === "edit-role" && (
        <Modal
          title="Edit Role"
          subtitle="Update role information."
          onClose={closeModal}
          busy={saving}
        >
          <form onSubmit={handleUpdateRole} className="space-y-5">
            <InputField
              label="Role Name"
              value={form.name}
              disabled={selectedRole?.is_system}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              required
            />

            {selectedRole?.is_system && (
              <p className="text-xs text-amber-600">
                System role names are protected.
              </p>
            )}

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>

              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                rows={3}
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* =================================================
          CREATE PERMISSION MODAL
      ================================================= */}

      {modal === "create-permission" && (
        <Modal
          title="Create Permission"
          subtitle="Add a new access permission to your system."
          onClose={closeModal}
          busy={saving}
        >
          <form onSubmit={handleCreatePermission} className="space-y-5">
            <InputField
              label="Permission Name"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="e.g. students.create"
              required
            />

            <InputField
              label="Module"
              value={form.module}
              onChange={(event) =>
                setForm({ ...form, module: event.target.value })
              }
              placeholder="e.g. students"
              required
            />

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>

              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                rows={3}
                placeholder="What does this permission allow?"
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {saving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Plus size={17} />
                )}
                Create Permission
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* =================================================
          EDIT PERMISSION MODAL
      ================================================= */}

      {modal === "edit-permission" && (
        <Modal
          title="Edit Permission"
          subtitle="Update the permission definition."
          onClose={closeModal}
          busy={saving}
        >
          <form onSubmit={handleUpdatePermission} className="space-y-5">
            <InputField
              label="Permission Name"
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              required
            />

            <InputField
              label="Module"
              value={form.module}
              onChange={(event) =>
                setForm({ ...form, module: event.target.value })
              }
              required
            />

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Description
              </label>

              <textarea
                value={form.description}
                onChange={(event) =>
                  setForm({ ...form, description: event.target.value })
                }
                rows={3}
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
              />
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                <Save size={17} />
                Save Changes
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* =================================================
          ROLE PERMISSIONS MODAL
      ================================================= */}

      {modal === "role-permissions" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
          <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">

            {/* HEADER */}
            <div className="flex items-center justify-between border-b border-slate-200 p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <ShieldCheck size={25} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Manage Role Permissions
                  </h2>

                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    Configure access for{" "}
                    <span className="font-bold text-indigo-600">
                      {formatName(selectedRole?.name || "")}
                    </span>
                  </p>
                </div>
              </div>

              <button
                onClick={closeModal}
                disabled={saving}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100"
              >
                <X size={21} />
              </button>
            </div>

            {/* SUMMARY */}
            <div className="grid grid-cols-2 gap-3 border-b border-slate-100 bg-slate-50 p-4 sm:grid-cols-3 sm:p-5">
              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <p className="text-xs text-slate-400">
                  Total Permissions
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-800">
                  {permissions.length}
                </p>
              </div>

              <div className="rounded-xl border border-indigo-100 bg-indigo-50 p-3">
                <p className="text-xs text-indigo-500">Selected</p>
                <p className="mt-1 text-2xl font-bold text-indigo-700">
                  {selectedPermissionIds.length}
                </p>
              </div>

              <div className="col-span-2 rounded-xl border border-emerald-100 bg-emerald-50 p-3 sm:col-span-1">
                <p className="text-xs text-emerald-600">Modules</p>
                <p className="mt-1 text-2xl font-bold text-emerald-700">
                  {modules.length}
                </p>
              </div>
            </div>

            {/* PERMISSIONS LIST */}
            <div className="flex-1 space-y-6 overflow-y-auto p-4 sm:p-6">

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-800">
                    Available Permissions
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Select the permissions this role should have.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      setSelectedPermissionIds(
                        permissions.map((permission) => permission.id)
                      )
                    }
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                  >
                    Select All
                  </button>

                  <button
                    onClick={() => setSelectedPermissionIds([])}
                    className="text-xs font-bold text-slate-500 hover:text-slate-800"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  value={permissionSearch}
                  onChange={(event) =>
                    setPermissionSearch(event.target.value)
                  }
                  placeholder="Search available permissions..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                />
              </div>

              {Object.entries(groupedAssignmentPermissions).map(
                ([module, items]) => {
                  const allSelected = items.every((permission) =>
                    selectedPermissionIds.includes(permission.id)
                  );

                  const selectedCount = items.filter((permission) =>
                    selectedPermissionIds.includes(permission.id)
                  ).length;

                  return (
                    <div
                      key={module}
                      className="overflow-hidden rounded-xl border border-slate-200"
                    >
                      <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-4 py-3">
                        <div className="flex items-center gap-2">
                          <LayoutGrid size={16} className="text-indigo-600" />

                          <h4 className="text-sm font-bold text-slate-800">
                            {formatName(module)}
                          </h4>

                          <span className="rounded-md bg-white px-2 py-0.5 text-xs text-slate-400">
                            {selectedCount}/{items.length}
                          </span>
                        </div>

                        <button
                          onClick={() => toggleModule(items)}
                          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
                        >
                          {allSelected ? "Deselect Module" : "Select Module"}
                        </button>
                      </div>

                      <div className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((permission) => {
                          const checked = selectedPermissionIds.includes(
                            permission.id
                          );

                          return (
                            <label
                              key={permission.id}
                              className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition ${
                                checked
                                  ? "border-indigo-200 bg-indigo-50/70"
                                  : "border-slate-100 bg-white hover:border-slate-300"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() =>
                                  togglePermission(permission.id)
                                }
                                className="mt-1 h-4 w-4 accent-indigo-600"
                              />

                              <div className="min-w-0">
                                <p className="break-all text-xs font-bold text-slate-800">
                                  {permission.name}
                                </p>

                                <p className="mt-1 text-xs text-slate-400">
                                  {permission.description || "No description"}
                                </p>
                              </div>

                              {checked && (
                                <Check
                                  size={15}
                                  className="ml-auto shrink-0 text-indigo-600"
                                />
                              )}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
              )}

              {selectablePermissions.length === 0 && (
                <EmptyState
                  title="No matching permissions"
                  description="Try another search term or clear the search."
                />
              )}
            </div>

            {/* FOOTER */}
            <div className="flex flex-col-reverse justify-between gap-3 border-t border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:px-6">
              <p className="text-xs text-slate-400">
                <Fingerprint size={14} className="mr-1 inline" />
                {selectedPermissionIds.length} permissions selected
              </p>

              <div className="flex gap-3">
                <button
                  onClick={closeModal}
                  disabled={saving}
                  className="flex-1 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 sm:flex-none"
                >
                  Cancel
                </button>

                <button
                  onClick={handleSaveRolePermissions}
                  disabled={saving}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 disabled:opacity-60 sm:flex-none"
                >
                  {saving ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Save size={17} />
                  )}
                  Save Permissions
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
