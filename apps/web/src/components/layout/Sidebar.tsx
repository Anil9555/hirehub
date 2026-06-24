import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, LogOut } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string;
  submenu?: NavLink[];
}

interface SidebarProps {
  links: NavLink[];
  logo?: React.ReactNode;
  onLogout?: () => void;
  collapsible?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  links,
  logo,
  onLogout,
  collapsible = true,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const location = useLocation();

  const toggleSubmenu = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]
    );
  };

  const isActive = (href: string) => location.pathname === href;

  const renderLink = (link: NavLink, depth = 0) => {
    const hasSubmenu = link.submenu && link.submenu.length > 0;
    const isExpanded = expandedItems.includes(link.label);

    if (hasSubmenu) {
      return (
        <div key={link.label}>
          <button
            onClick={() => toggleSubmenu(link.label)}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
              isExpanded ? "bg-primary-50 text-primary-600" : "text-slate-600 hover:bg-slate-100"
            }`}
            style={{ paddingLeft: `${(depth + 1) * 16}px` }}
          >
            {link.icon && <span className="flex-shrink-0">{link.icon}</span>}
            {!collapsed && (
              <>
                <span className="flex-1 text-left text-sm font-medium">{link.label}</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}
                />
              </>
            )}
          </button>
          {isExpanded && !collapsed && (
            <div className="bg-slate-50">
              {link.submenu?.map((sublink) => renderLink(sublink, depth + 1))}
            </div>
          )}
        </div>
      );
    }

    return (
      <Link
        key={link.href}
        to={link.href}
        className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
          isActive(link.href)
            ? "bg-primary-600 text-white"
            : "text-slate-600 hover:bg-slate-100"
        }`}
        style={{ paddingLeft: `${(depth + 1) * 16}px` }}
      >
        {link.icon && <span className="flex-shrink-0">{link.icon}</span>}
        {!collapsed && (
          <>
            <span>{link.label}</span>
            {link.badge && (
              <span className="ml-auto px-2 py-1 rounded-full text-xs bg-danger text-white">
                {link.badge}
              </span>
            )}
          </>
        )}
      </Link>
    );
  };

  return (
    <aside
      className={`border-r border-border bg-white transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      } fixed left-0 top-0 h-screen flex flex-col`}
    >
      {/* Logo */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        {!collapsed && logo ? (
          <div className="text-xl font-bold">{logo}</div>
        ) : (
          <div className="text-xl font-bold">HH</div>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-2">
        {links.map((link) => renderLink(link))}
      </nav>

      {/* Logout Button */}
      {onLogout && (
        <div className="p-4 border-t border-border">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium text-danger hover:bg-danger/10 transition-colors"
          >
            <LogOut size={18} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
