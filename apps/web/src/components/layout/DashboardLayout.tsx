import React from "react";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";

interface NavLink {
  label: string;
  href: string;
  icon?: React.ReactNode;
  badge?: string;
  submenu?: NavLink[];
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  sidebarLinks?: NavLink[];
  title?: string;
  user?: { name: string; email: string; avatar?: string };
  onLogout?: () => void;
  sidebarCollapsible?: boolean;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({
  children,
  sidebarLinks = [],
  title,
  user,
  onLogout,
  sidebarCollapsible = true,
}) => {
  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar
        links={sidebarLinks}
        onLogout={onLogout}
        collapsible={sidebarCollapsible}
      />

      <div className="flex-1 flex flex-col ml-64 overflow-hidden">
        <Navbar title={title} user={user} />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
