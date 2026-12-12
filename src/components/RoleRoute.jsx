import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  ShieldAlert,
  LockKeyhole,
  ArrowLeft,
  LayoutDashboard,
  Headset,
  UserX,
} from "lucide-react";

export default function RoleRoute({ allowedRoles = [] }) {
  const { user, loading } = useAuth();
    const navigate = useNavigate();

  if (loading) {
    return <div className="p-6 text-center">Checking access...</div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  // Normalize role values to avoid case mismatches.
  const userRole = String(user.roles.map(data=>data.name) || "").toLowerCase();

  const permitted = allowedRoles
    .map((role) => role.toLowerCase())
    .includes(userRole);

  if (!permitted) {
    return (
      <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50 px-6 py-16">

      {/* Background decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-200/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-blue-200/20 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">

        {/* Main icon */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-indigo-100 bg-white shadow-xl shadow-indigo-100/60">
          <div className="absolute inset-2 rounded-[1.5rem] bg-indigo-50" />

          <UserX
            size={62}
            strokeWidth={1.5}
            className="relative text-indigo-600"
          />

          <div className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-amber-500 text-white shadow-lg">
            <LockKeyhole size={17} />
          </div>
        </div>

        {/* Status */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-100 bg-amber-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-700">
          <ShieldAlert size={15} />
          Restricted Access
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Access Denied
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-500 sm:text-lg">
          Your account doesn't have the required access level to view this
          section. Please contact your administrator if you need access.
        </p>

        {/* Notice */}
        <div className="mx-auto mt-8 flex max-w-md items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/70 p-4 text-left">
          <ShieldAlert
            size={20}
            className="mt-0.5 shrink-0 text-blue-600"
          />
          <p className="text-sm leading-6 text-blue-800">
            This section is restricted based on your assigned system role.
            Your current account permissions do not allow access.
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-xl active:scale-95"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>

          <button
            onClick={() => navigate("/dashboard", { replace: true })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-indigo-50 active:scale-95"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Headset size={16} />
          <span>Need access? Contact your system administrator.</span>
        </div>

        <p className="mt-3 text-xs font-medium tracking-widest text-slate-300">
          SYSTEM SECURITY · ROLE-BASED ACCESS
        </p>
      </div>
    </div>
    );
  }

  return <Outlet />;
}