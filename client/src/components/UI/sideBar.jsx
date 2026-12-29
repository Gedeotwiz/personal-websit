import { NavLink } from "react-router-dom";

const navigation = [
  { to: "/admin", label: "Overview", icon: "⌂", end: true },
  { to: "/admin/blog", label: "Blog posts", icon: "▤" },
  { to: "/admin/experiance", label: "Experience", icon: "◷" },
  { to: "/admin/projects", label: "Projects", icon: "◇" },
  { to: "/admin/comments", label: "Comments", icon: "◌" },
  { to: "/admin/subscribers", label: "Subscribers", icon: "◎" },
  { to: "/admin/media", label: "Media library", icon: "▧" },
  { to: "/admin/certificates", label: "Certificates", icon: "▱" },
];

export default function SideBar() {
  return (
    <aside className="admin-sidebar">
      <NavLink className="admin-brand" to="/" aria-label="Gedeon home">
        <span className="admin-brand-mark">G</span>
        <span>
          GEDEON<span>.</span>
        </span>
      </NavLink>
      <div className="admin-sidebar-label">WORKSPACE</div>
      <nav aria-label="Admin sections">
        {navigation.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `admin-nav-item${isActive ? " active" : ""}`
            }
          >
            <span className="admin-nav-icon" aria-hidden="true">
              {item.icon}
            </span>
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="admin-sidebar-bottom">
        <span className="admin-user-avatar">TG</span>
        <span>
          <strong>Gedeon</strong>
          <small>Administrator</small>
        </span>
        <span className="admin-user-menu">···</span>
      </div>
    </aside>
  );
}
