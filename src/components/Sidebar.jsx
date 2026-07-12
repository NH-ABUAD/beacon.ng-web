import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Map,
  Users,
  AlertCircle,
  Settings as SettingsIcon,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { to: "/admin", label: "Dashboard Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/reports", label: "Report Management", icon: ClipboardList },
  { to: "/admin/crime-map", label: "Crime Map & Analysis", icon: Map },
  { to: "/admin/users", label: "User Managements", icon: Users },
  { to: "/admin/logs", label: "System Logs", icon: AlertCircle },
  { to: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="lg:hidden flex items-center gap-3 px-4 py-3 border-b border-gray-100 bg-white">
        <button onClick={() => setIsOpen(true)} className="text-gray-500">
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-2 font-bold text-lg">
          <span className="w-3 h-3 rounded-full bg-blue-900" />
          <span>BEACON</span>
        </div>
      </div>

      {isOpen && (
        <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/40 z-40 lg:hidden" />
      )}

      <aside
        className={`bg-white px-4 py-6
        fixed top-0 left-0 h-screen w-64 z-50 transform transition-transform duration-200
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        lg:static lg:translate-x-0 lg:h-screen lg:z-auto`}
      >
        <div className="flex items-center justify-between px-2 mb-8">
          <div className="flex items-center gap-2 font-bold text-lg">
            <span className="w-3 h-3 rounded-full bg-blue-900" />
            <span>BEACON</span>
          </div>
          <button onClick={() => setIsOpen(false)} className="lg:hidden text-gray-400">
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1.5">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive ? "bg-blue-900 text-white" : "text-gray-500 hover:bg-gray-50"
                }`
              }
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}