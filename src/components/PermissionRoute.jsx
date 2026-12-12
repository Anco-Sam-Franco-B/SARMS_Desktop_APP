import { Navigate,useNavigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import {
  ShieldX,
  LockKeyhole,
  ArrowLeft,
  House,
  ShieldAlert,
  Headset,
} from "lucide-react";


export default function PermissionRoute({
  permissions = [],
  requireAll = false,
}) {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return <div className="p-6 text-center">Checking permissions...</div>;
  }

  if (!user) {
    return <Navigate to="/" replace />;
  }

  const userPermissions = user.permissions || [];

  const allowed = requireAll
    ? permissions.every((permission) =>
        userPermissions.includes(permission)
      )
    : permissions.some((permission) =>
        userPermissions.includes(permission)
      );

  if (!allowed) {
    return (
      <div className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50 px-6 py-16">

      {/* Background decorations */}
      <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-200/20 blur-3xl" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-200/20 blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-xl text-center">

        {/* Icon */}
        <div className="relative mx-auto mb-8 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-blue-100 bg-white shadow-xl shadow-blue-100/60">
          <div className="absolute inset-2 rounded-[1.5rem] bg-blue-50" />

          <ShieldX
            size={66}
            strokeWidth={1.5}
            className="relative text-blue-600"
          />

          <div className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-red-500 text-white shadow-lg">
            <LockKeyhole size={17} />
          </div>
        </div>

        {/* Status */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-red-100 bg-red-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-red-600">
          <ShieldAlert size={15} />
          Access Restricted
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
          Permission Denied
        </h1>

        <p className="mx-auto mt-5 max-w-md text-base leading-7 text-slate-500 sm:text-lg">
          You don't have the required permissions to access this page.
          Your account may not have access to this resource.
        </p>

        {/* Information */}
        <div className="mx-auto mt-8 flex max-w-md items-start gap-3 rounded-xl border border-amber-100 bg-amber-50/70 p-4 text-left">
          <ShieldAlert className="mt-0.5 shrink-0 text-amber-600" size={20} />
          <p className="text-sm leading-6 text-amber-800">
            If you believe this is a mistake, please contact your system
            administrator to request access.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl active:scale-95"
          >
            <ArrowLeft size={19} />
            Go Back
          </button>

          <button
            onClick={() => navigate("/dashboard", { replace: true })}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-7 py-3.5 font-semibold text-slate-700 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 active:scale-95"
          >
            <House size={18} />
            Dashboard
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 flex items-center justify-center gap-2 text-sm text-slate-400">
          <Headset size={16} />
          <span>Need help? Contact your administrator.</span>
        </div>

        <p className="mt-3 text-xs font-medium tracking-widest text-slate-300">
          SYSTEM SECURITY · ACCESS CONTROL
        </p>
      </div>
    </div>
    );
  }

  return <Outlet />;
}