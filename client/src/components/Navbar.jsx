import { NavLink, useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const linkClassName = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-slate-900 text-white"
      : "text-slate-600 hover:bg-white hover:text-slate-900"
  }`;

export default function Navbar() {
  const navigate = useNavigate();
  const { isAuthenticated, logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/70 bg-stone-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-900 text-sm font-semibold text-white">
            GST
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-teal-700">
              Tax Operations
            </p>
            <p className="text-lg font-semibold text-slate-900">
              GST Tax & Compliance Platform
            </p>
          </div>
        </NavLink>

        <div className="flex flex-wrap items-center gap-3">
          <NavLink to="/" className={linkClassName}>
            Home
          </NavLink>
          {/* NEW ITEMS */}
          <div className="relative group">
            <a href="/#services" className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white hover:text-slate-900">
              Services
            </a>

            {/* MEGA MENU */}
          </div>

          <a
            href="/#careers"
            className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white hover:text-slate-900"
          >
            Careers
          </a>

          {isAuthenticated ? (
            <>
              <NavLink
                to={user?.role === "admin" ? "/admin" : "/dashboard"}
                className={linkClassName}
              >
                {user?.role === "admin" ? "Admin" : "Dashboard"}
              </NavLink>
              <div className="rounded-full border border-white bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
                {user?.name} | {user?.role}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-orange-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-orange-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClassName}>
                Login
              </NavLink>
              <NavLink
                to="/register"
                className="rounded-full bg-teal-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-800"
              >
                Register
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
