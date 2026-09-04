import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Menu,
  X,
  Briefcase,
  LogOut,
  User,
  LayoutDashboard,
  BookmarkCheck,
  FileText,
  LogIn,
  UserPlus,
} from "lucide-react";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll detection for glassmorphism effect
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
    setMobileMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  const linkClasses = (path) =>
    `relative flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive(path)
        ? "bg-primary-50 text-primary-700 font-semibold"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
    }`;

  return (
    <nav className="navbar-base navbar-glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div
              className="flex items-center justify-center w-9 h-9 rounded-xl transition-all duration-200 group-hover:scale-105"
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)",
                boxShadow: "0 2px 10px rgba(99,102,241,0.35)",
              }}
            >
              <Briefcase size={18} className="text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">
              Campus<span className="text-primary-500">Hire</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-0.5">
            <Link to="/jobs" className={linkClasses("/jobs")}>
              <Briefcase size={15} />
              Jobs
            </Link>

            {user && user.role === "student" && (
              <>
                <Link to="/my-applications" className={linkClasses("/my-applications")}>
                  <FileText size={15} />
                  My Applications
                </Link>
                <Link to="/saved-jobs" className={linkClasses("/saved-jobs")}>
                  <BookmarkCheck size={15} />
                  Saved
                </Link>
                <Link to="/profile" className={linkClasses("/profile")}>
                  <User size={15} />
                  Profile
                </Link>
              </>
            )}

            {user && user.role === "recruiter" && (
              <>
                <Link to="/recruiter/dashboard" className={linkClasses("/recruiter/dashboard")}>
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
                <Link to="/recruiter/post-job" className={linkClasses("/recruiter/post-job")}>
                  <Briefcase size={15} />
                  Post Job
                </Link>
                <Link to="/profile" className={linkClasses("/profile")}>
                  <User size={15} />
                  Profile
                </Link>
              </>
            )}

            {/* Auth buttons */}
            {user ? (
              <div className="flex items-center gap-3 ml-4 pl-4 border-l border-slate-200">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{ background: "linear-gradient(135deg, #6366f1 0%, #4338ca 100%)" }}>
                    {user.name?.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-medium text-slate-700">
                    {user.name?.split(" ")[0]}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 ml-4 pl-4 border-l border-slate-200/60">
                <Link
                  to="/login"
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-lg transition-colors text-primary-600 hover:bg-primary-50"
                >
                  <LogIn size={15} />
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white rounded-lg transition-all duration-200 hover:-translate-y-px"
                  style={{
                    background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
                    boxShadow: "0 2px 10px rgba(245,158,11,0.35)",
                  }}
                >
                  <UserPlus size={15} />
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg transition-colors text-slate-600 hover:bg-slate-100"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-1 border-t border-slate-200 mt-2 pt-2">
            <Link
              to="/jobs"
              className={linkClasses("/jobs")}
              onClick={() => setMobileMenuOpen(false)}
            >
              <Briefcase size={15} />
              Jobs
            </Link>

            {user && user.role === "student" && (
              <>
                <Link to="/my-applications" className={linkClasses("/my-applications")} onClick={() => setMobileMenuOpen(false)}>
                  <FileText size={15} />
                  My Applications
                </Link>
                <Link to="/saved-jobs" className={linkClasses("/saved-jobs")} onClick={() => setMobileMenuOpen(false)}>
                  <BookmarkCheck size={15} />
                  Saved Jobs
                </Link>
              </>
            )}

            {user && user.role === "recruiter" && (
              <>
                <Link to="/recruiter/dashboard" className={linkClasses("/recruiter/dashboard")} onClick={() => setMobileMenuOpen(false)}>
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
                <Link to="/recruiter/post-job" className={linkClasses("/recruiter/post-job")} onClick={() => setMobileMenuOpen(false)}>
                  <Briefcase size={15} />
                  Post Job
                </Link>
              </>
            )}

            {user && (
              <Link to="/profile" className={linkClasses("/profile")} onClick={() => setMobileMenuOpen(false)}>
                <User size={15} />
                Profile
              </Link>
            )}

            <div className="pt-3 border-t border-slate-200 mt-3">
              {user ? (
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 w-full px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <LogOut size={15} />
                  Logout
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link
                    to="/login"
                    className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LogIn size={15} />
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-white rounded-lg"
                    style={{ background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)" }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <UserPlus size={15} />
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
