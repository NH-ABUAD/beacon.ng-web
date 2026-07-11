import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Map,
  Users,
  History,
  Settings as SettingsIcon,
} from "lucide-react";

const navItems = [
  {
    to: "/admin",
    label: "Dashboard Overview",
    icon: LayoutDashboard,
    end: true,
  },
  { to: "/admin/reports", label: "Report Management", icon: ClipboardList },
  { to: "/admin/crime-map", label: "Crime Map & Analysis", icon: Map },
  { to: "/admin/users", label: "User Management", icon: Users },
  { to: "/admin/logs", label: "System Logs", icon: History },
  { to: "/admin/settings", label: "Settings", icon: SettingsIcon },
];

export default function Sidebar() {
  return (
    <aside className="border-r border-slate-200 px-4 py-6 bg-white">
      <div className="flex items-center gap-2 px-2 mb-8 font-bold text-lg">
        <span className="w-2.5 h-2.5 rounded-full bg-blue-800" />
        <span>BEACON</span>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }>
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
