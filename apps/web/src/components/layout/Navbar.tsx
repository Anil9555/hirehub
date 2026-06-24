import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Avatar } from "../ui/Avatar";
import { Button } from "../ui/Button";

interface NavbarProps {
  logo?: React.ReactNode;
  title?: string;
  user?: { name: string; email: string; avatar?: string };
  onLogout?: () => void;
  rightContent?: React.ReactNode;
}

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  title = "HireHub AI",
  user,
  onLogout,
  rightContent,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-sticky bg-white border-b border-border shadow-sm">
      <div className="px-4 py-3 max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            {logo ? (
              <div className="text-2xl">{logo}</div>
            ) : (
              <div className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                HireHub
              </div>
            )}
            <span className="hidden md:inline text-sm font-medium text-slate-600">
              {title}
            </span>
          </Link>

          {rightContent && (
            <div className="hidden md:flex items-center gap-4">{rightContent}</div>
          )}

          <div className="flex items-center gap-3">
            {user && (
              <div className="flex items-center gap-3">
                <Avatar
                  src={user.avatar}
                  initials={user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                  size="sm"
                />
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-slate-900">{user.name}</p>
                  <p className="text-xs text-slate-600">{user.email}</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isOpen && rightContent && (
          <div className="md:hidden mt-4 pt-4 border-t border-border flex flex-col gap-3">
            {rightContent}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
