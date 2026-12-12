
import React, { useState } from "react";
import {
  PanelLeftClose,
  PanelLeftOpen,
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
  ChartNoAxesCombined,
  Settings,
  ShieldCheck,
  ChevronRight,
  School,
  SheetIcon,
  ClipboardList,
  BrainCircuit,
  CalendarRange,
  UserRound,
  Building2,
  ShieldCogCorner,
  
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "Overview",
    items: [
      { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    ],
  },
  {
    title: "Academics",
    items: [
      { name: "Academics & Terms", path: "/academics-terms", icon: CalendarRange },
      { name: "Trades & Departments", path: "/trades-departments", icon: Building2 },
      { name: "Students", path: "/students", icon: Users },
      { name: "Enrollments & Admissions", path: "/enrollments-admissions", icon: ClipboardList},
      { name: "Teachers", path: "/teachers", icon: UserRound },
      { name: "Classes", path: "/classes", icon: School },
      { name: "Subjects", path: "/subjects", icon: BookOpen },
      { name: "Marks Sheet", path: "/marksheet", icon:  SheetIcon},
      { name: "Attendance", path: "/attendance", icon: ClipboardCheck },
      { name: "Timetable", path: "/timetable", icon: CalendarDays },
      { name: "Assessment & Exams", path: "/assessments", icon: ClipboardList },
      { name: "Student Promotion", path: "/student-promotion", icon: GraduationCap }
    ],
  },
  {
    title: "Management",
    items: [
      { name: "AI & Analytics", path: "/ai-analytics", icon: BrainCircuit },
      { name: "Reports", path: "/reports", icon: ChartNoAxesCombined },
      { name: "Settings", path: "/settings", icon: Settings },
      { name: "Security", path: "/security", icon: ShieldCogCorner },
      { name: "Role & Permission Management", path: "/role-permissions", icon: ShieldCheck}
    ],
  },
];

function NavBar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={` mt-10
        relative flex h-[95vh] shrink-0 flex-col
        border-r border-gray-200 bg-white
        transition-[width] duration-300 ease-in-out
        ${collapsed ? "w-[76px]" : "w-[260px]"}
      `}
    >
      {/* Header */}
      <div className="flex h-[72px] items-center justify-between border-b border-gray-100 px-4">

        <div className="flex min-w-0 items-center gap-3">

          {!collapsed && (
            <div className="min-w-0">
              <h1 className="truncate text-sm font-bold text-gray-900">
                Admin Panel
              </h1>
              <p className="text-[10px] text-gray-400">
                Academic Management
              </p>
            </div>
          )}
        </div>

        <button
          onClick={() => setCollapsed(!collapsed)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="
            flex h-8 w-8 shrink-0 items-center justify-center
            rounded-lg text-gray-400
            transition-all duration-200
            hover:bg-gray-100 hover:text-gray-900
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-blue-500
          "
        >
          {collapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-6 overflow-y-auto overflow-x-hidden px-3 py-5">

        {navigation.map((section) => (
          <div key={section.title}>

            {!collapsed && (
              <h2 className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.12em] text-gray-400">
                {section.title}
              </h2>
            )}

            {collapsed && (
              <div className="mx-auto mb-3 h-px w-8 bg-gray-200" />
            )}

            <div className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === "/"}
                    title={collapsed ? item.name : undefined}
                    className={({ isActive }) => `
                      group relative flex h-10 items-center gap-3
                      rounded-lg px-3 text-[13px] font-medium
                      transition-all duration-200
                      ${
                        isActive
                          ? "bg-blue-50 text-blue-700"
                          : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                      }
                      ${collapsed ? "justify-center px-0" : ""}
                    `}
                  >
                    {({ isActive }) => (
                      <>
                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.3 : 1.8}
                          className="shrink-0"
                        />

                        {!collapsed && (
                          <>
                            <span className="flex-1 truncate">
                              {item.name}
                            </span>

                            {isActive && (
                              <ChevronRight
                                size={15}
                                className="text-blue-500"
                              />
                            )}
                          </>
                        )}

                        {collapsed && (
                          <span className="
                            pointer-events-none absolute left-[65px]
                            z-50 whitespace-nowrap rounded-md
                            bg-gray-900 px-3 py-2 text-xs
                            text-white opacity-0 shadow-lg
                            transition-opacity duration-200
                            group-hover:opacity-100
                          ">
                            {item.name}
                          </span>
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}

      </nav>

      {/* Footer */}
      <div className="border-t border-gray-100 p-3">
        <div className={`
          flex items-center rounded-lg bg-gray-50 p-2
          ${collapsed ? "justify-center" : "gap-3"}
        `}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-100 text-green-600">
            <ShieldCheck size={17} />
          </div>

          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-gray-700">
                System Secure
              </p>
              <p className="text-[10px] text-gray-400">
                All systems operational
              </p>
            </div>
          )}
        </div>

      </div>
    </aside>
  );
}

export default NavBar;
