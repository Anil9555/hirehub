import React from "react";
import { Navbar } from "./Navbar";
import { Link } from "react-router-dom";

interface PublicLayoutProps {
  children: React.ReactNode;
  title?: string;
  user?: { name: string; email: string; avatar?: string };
  onLogout?: () => void;
  navLinks?: React.ReactNode;
  showFooter?: boolean;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({
  children,
  title,
  user,
  onLogout,
  navLinks,
  showFooter = true,
}) => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar title={title} user={user} rightContent={navLinks} />

      <main className="flex-1">{children}</main>

      {showFooter && (
        <footer className="bg-white border-t border-border mt-20">
          <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div>
                <h3 className="font-bold text-lg mb-4">HireHub AI</h3>
                <p className="text-slate-600 text-sm">
                  AI-powered job portal connecting talent with opportunity.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-4">For Candidates</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    <Link to="/jobs" className="hover:text-primary-600 transition-colors">
                      Browse Jobs
                    </Link>
                  </li>
                  <li>
                    <Link to="/dashboard" className="hover:text-primary-600 transition-colors">
                      Dashboard
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-4">For Recruiters</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    <Link to="/" className="hover:text-primary-600 transition-colors">
                      Post Jobs
                    </Link>
                  </li>
                  <li>
                    <Link to="/" className="hover:text-primary-600 transition-colors">
                      Pricing
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-slate-900 mb-4">Company</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    <Link to="/" className="hover:text-primary-600 transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link to="/" className="hover:text-primary-600 transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600">
              <p>&copy; 2026 HireHub AI. All rights reserved.</p>
              <div className="flex gap-6 mt-4 md:mt-0">
                <Link to="/" className="hover:text-primary-600 transition-colors">
                  Privacy
                </Link>
                <Link to="/" className="hover:text-primary-600 transition-colors">
                  Terms
                </Link>
              </div>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default PublicLayout;
