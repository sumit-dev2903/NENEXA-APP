import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CheckSquare,
  CalendarDays,
  Columns3,
  ChartNoAxesCombined,
  Tags,
  Bell,
  UserRound,
  Settings,
  Sparkles,
  PanelLeftClose,
} from "lucide-react";

const menu = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "My Tasks", path: "/tasks", icon: CheckSquare },
  { label: "Calendar", path: "/calendar", icon: CalendarDays },
  { label: "Kanban Board", path: "/kanban", icon: Columns3 },
  { label: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { label: "Categories", path: "/categories", icon: Tags },
  { label: "Notifications", path: "/notifications", icon: Bell },
];

export default function Sidebar({ open, closeSidebar }) {
  return (
    <>
      {open && <div className="sidebar-overlay" onClick={closeSidebar} />}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <Sparkles size={21} />
          </div>
          <div>
            <h2>NENEXA</h2>
            <span>YOUR PRODUCTIVITY SPACE</span>
          </div>
          <button className="mobile-close" onClick={closeSidebar}>
            <PanelLeftClose size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="navigation">
          {menu.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              onClick={closeSidebar}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{label}</span>
              {label === "Notifications" && (
                <span className="nav-dot" />
              )}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="profile-mini">
            <div className="avatar">N</div>
            <div>
              <strong>My Workspace</strong>
              <span>Personal account</span>
            </div>
          </div>

          <NavLink to="/profile" className="nav-link">
            <UserRound size={18} />
            <span>Profile</span>
          </NavLink>

          <NavLink to="/settings" className="nav-link">
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
        </div>

        <div className="sidebar-footer">CRAFTED FOR CLARITY · 2026</div>
      </aside>
    </>
  );
}