"use client";

import { useState, useEffect, useRef } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, Users, BookOpen, BarChart2, Home,
  MessageSquare, Settings, Bell, LogOut, ChevronLeft, Menu,
  Search, X,
} from "lucide-react";

const BASE = "/dashboard/teacher";

const navItems = [
  { to: BASE,                label: "Dashboard", icon: Home },
  { to: `${BASE}/programs`,  label: "Programs",  icon: BookOpen },
  { to: `${BASE}/calendar`,  label: "Session",   icon: Calendar },
  { to: `${BASE}/students`,  label: "Students",  icon: Users },
  { to: `${BASE}/analytics`, label: "Analytics", icon: BarChart2 },
  { to: `${BASE}/messages`,  label: "Messages",  icon: MessageSquare },
  { to: `${BASE}/settings`,  label: "Settings",  icon: Settings },
];

export const TeacherDashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => { setIsMobileOpen(false); }, [location]);

  const handleLogout = () => { logout(); navigate("/"); };

  const getCurrentTitle = () => {
    const matched = navItems.find(n =>
      n.to === BASE
        ? location.pathname === BASE || location.pathname === `${BASE}/`
        : location.pathname.startsWith(n.to)
    );
    return matched ? matched.label : "Overview";
  };

  const handleSearchEnter = () => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return;
    const match = navItems.find(n => n.label.toLowerCase().includes(q));
    if (match) { navigate(match.to); setSearchQuery(""); }
  };

  const sidebarWidth = isMobile ? 0 : (isCollapsed ? 80 : 260);
  const sidebarVisible = isMobile ? isMobileOpen : true;
  const sidebarDisplayWidth = isCollapsed && !isMobile ? 80 : 260;

  return (
    <div className="h-screen overflow-hidden bg-[#F8FAFC] font-['Nunito'] flex w-full relative">

      {/* Mobile backdrop overlay */}
      <AnimatePresence>
        {isMobile && isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 z-40"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* SIDEBAR */}
      <motion.aside
        className="fixed inset-y-0 left-0 z-50 flex flex-col bg-[#10878B] text-white p-4 justify-between select-none h-screen overflow-hidden"
        animate={{
          width: sidebarDisplayWidth,
          x: sidebarVisible ? 0 : -sidebarDisplayWidth,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="flex flex-col min-h-0 flex-1">

          {/* Logo + collapse toggle */}
          <div className="flex items-center justify-between h-16 px-2 mb-6 shrink-0">
            <AnimatePresence mode="wait">
              {(!isCollapsed || isMobileOpen) && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="overflow-hidden"
                >
                  <img
                    src="/images/logo_blanc_Qabas.svg"
                    alt="Qabas"
                    className="h-12 w-auto object-contain select-none"
                    draggable={false}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={() => setIsCollapsed(c => !c)}
              className="hidden md:flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10 transition-colors shrink-0 ml-auto"
              title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <motion.span
                animate={{ rotate: isCollapsed ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="flex"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.span>
            </button>
          </div>

          {/* Nav links */}
          <nav className="space-y-1 overflow-hidden">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === BASE}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-full px-4 py-3 text-[15px] font-bold transition-all duration-200 ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "text-white/70 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <AnimatePresence mode="wait">
                    {(!isCollapsed || isMobileOpen) && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="flex-1 overflow-hidden whitespace-nowrap"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sign out */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-[15px] font-bold text-white/70 hover:text-white transition-colors shrink-0"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          <AnimatePresence mode="wait">
            {(!isCollapsed || isMobileOpen) && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                Sign out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </motion.aside>

      {/* MAIN CONTENT */}
      <motion.div
        className="flex flex-col h-screen overflow-hidden min-w-0 flex-1"
        animate={{ paddingLeft: sidebarWidth }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        {/* FIXED TOP BAR */}
        <header className="h-20 bg-white border-b border-slate-100/80 px-4 sm:px-8 flex items-center justify-between shrink-0 z-20 shadow-[0_1px_8px_rgba(6,85,103,0.06)]">

          {/* Left: mobile menu + page title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="p-2 md:hidden rounded-full hover:bg-slate-100 transition-colors"
            >
              <Menu className="h-5 w-5 text-[#065567]" />
            </button>
            <h1 className="text-lg sm:text-2xl font-black text-[#065567] whitespace-nowrap">
              {getCurrentTitle()}
            </h1>
          </div>

          {/* Right: search + bell + avatar */}
          <div className="flex items-center gap-3 shrink-0">

            {/* Search bar */}
            <div className="hidden sm:flex items-center h-10 w-56 rounded-full border border-slate-200 bg-[#F8FAFC] hover:border-[#10878B]/40 focus-within:border-[#10878B] focus-within:bg-white focus-within:shadow-[0_0_0_3px_rgba(16,135,139,0.12)] transition-all">
              <Search className="ml-3.5 h-4 w-4 text-slate-400 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                placeholder="Search..."
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearchEnter();
                  if (e.key === "Escape") { setSearchQuery(""); searchInputRef.current?.blur(); }
                }}
                className="flex-1 bg-transparent px-3 text-[13px] font-semibold text-[#065567] placeholder:text-slate-400 outline-none min-w-0"
              />
              {searchQuery && (
                <button
                  onClick={() => { setSearchQuery(""); searchInputRef.current?.focus(); }}
                  className="mr-2 text-slate-400 hover:text-[#065567] transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Bell */}
            <button className="h-10 w-10 rounded-full bg-[#F8FAFC] border border-slate-100 flex items-center justify-center text-[#4A7D88] hover:bg-[#E6F2F4] transition-colors">
              <Bell className="h-5 w-5" />
            </button>

            {/* Avatar */}
            <div className="h-10 w-10 rounded-full bg-[#CFE7E8] flex items-center justify-center overflow-hidden shrink-0">
              {user?.avatarUrl ? (
                <img src={user.avatarUrl} alt={`${user.prenom ?? ""} ${user.nom ?? ""}`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[#065567] font-black text-sm">
                  {user?.prenom ? user.prenom[0].toUpperCase() : "T"}
                </span>
              )}
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-4 sm:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </motion.div>
    </div>
  );
};