import { NavLink } from 'react-router-dom';

export default function SidebarNav({ groups }) {
  return (
    <nav className="sidebar-nav">
      {groups.map((group) => (
        <div key={group.label}>
          <div className="sidebar-nav__label">{group.label}</div>
          {group.items.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="sidebar-nav__item">
              <span className="sidebar-nav__icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}
