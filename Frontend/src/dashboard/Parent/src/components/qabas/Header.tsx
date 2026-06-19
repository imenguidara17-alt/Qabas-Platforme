import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Home,
  Users,
  Calendar,
  MessageCircle,
  CreditCard,
  GraduationCap,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../../../../../context/AuthContext";
import { children as mockChildren } from "../../lib/qabas-mock";

const BASE = "/dashboard/parent";

const navItems = [
  { to: BASE, label: "Dashboard", icon: Home },
  { to: `${BASE}/mes-enfants`, label: "My children", icon: Users },
  { to: `${BASE}/planning`, label: "Schedule", icon: Calendar },
  { to: `${BASE}/messages`, label: "Messages", icon: MessageCircle },
  { to: `${BASE}/paiements`, label: "Payments", icon: CreditCard },
] as const;

// Nav link typography class — Nunito 700, 14px, lh 100%, #065567
// Tailwind requires Nunito to be configured in tailwind.config as font-nunito,
// e.g.: fontFamily: { nunito: ['"Nunito"', 'sans-serif'] }
// and the font loaded via index.html / global CSS:
// @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@700&display=swap');
const navLinkBase =
  "font-nunito font-bold text-[14px] leading-none tracking-normal text-center text-[#065567] transition-colors";
const navLinkHover = "hover:text-[#0A6A75]";
const navLinkActive = "text-[#065567] underline underline-offset-4 decoration-2 decoration-[#065567]";
const navLinkInactive = `${navLinkHover}`;

export function Header() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [childDropOpen, setChildDropOpen] = useState(false);

  const isActive = (to: string) =>
    to === BASE ? pathname === BASE : pathname.startsWith(to);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#F1F1F1] shadow-sm">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10">

        {/* TOP BAR */}
        <div className="flex items-center justify-between h-[88px]">

          {/* LOGO */}
          <Link to={BASE} className="flex items-center gap-3 shrink-0">
            <div className="leading-none">
              <h2 className="text-[20px] font-extrabold text-[#0A5C67]">
                Qabas
              </h2>
            </div>
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => {
              const active = isActive(item.to);

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`${navLinkBase} ${active ? navLinkActive : navLinkInactive}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* Bell */}
            <button className="hidden md:flex relative w-[50px] h-[50px] rounded-full bg-white border border-[#ECECEC] shadow-[0_2px_10px_rgba(0,0,0,0.05)] items-center justify-center hover:bg-[#FAFAFA] transition-all">
              <Bell className="w-4 h-4 text-[#667085]" />
              <span className="absolute top-[11px] right-[12px] w-[10px] h-[10px] rounded-full bg-[#FF6B57] border-2 border-white" />
            </button>

            {/* Parent */}
            <div className="relative hidden md:block">
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="h-[54px] pl-[6px] pr-[16px] rounded-full bg-white border border-[#ECECEC] shadow-[0_2px_10px_rgba(0,0,0,0.05)] flex items-center gap-2 hover:bg-[#FAFAFA] transition-all"
              >
                <img
                  src="https://randomuser.me/api/portraits/women/79.jpg"
                  alt="Parent"
                  className="w-[38px] h-[38px] rounded-full object-cover border border-[#E5E7EB]"
                />
                <span className="text-[15px] font-semibold text-[#4B5563]">
                  Sarah
                </span>
                <ChevronDown className="w-4 h-4 text-[#98A2B3]" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-[240px] bg-white rounded-[24px] border border-[#ECECEC] shadow-[0_12px_32px_rgba(0,0,0,0.10)] p-3">
                  <div className="flex items-center gap-3 px-2 pb-3">
                    <img
                      src="https://randomuser.me/api/portraits/women/79.jpg"
                      alt="Parent"
                      className="w-11 h-11 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-[15px] font-semibold text-[#344054]">
                        Parent
                      </p>
                      <p className="text-[12px] text-[#98A2B3]">
                        parent@qabas.tn
                      </p>
                    </div>
                  </div>

                  <div className="h-px bg-[#F1F1F1] my-2" />

                  <Link
                    to={`${BASE}/mon-compte`}
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 rounded-2xl hover:bg-[#F8FAFA] text-[14px] font-medium text-[#344054]"
                  >
                    My profile
                  </Link>

                  <Link
                    to={`${BASE}/mon-compte`}
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 rounded-2xl hover:bg-[#F8FAFA] text-[14px] font-medium text-[#344054]"
                  >
                    Settings
                  </Link>

                  {mockChildren.length === 1 ? (
                    <Link
                      to={`/dashboard/kid?childId=${mockChildren[0].id}`}
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-2 px-4 py-3 rounded-2xl hover:bg-[#EAF9F6] text-[14px] font-medium text-[#10878B]"
                    >
                      <GraduationCap className="w-4 h-4" />
                      Child's Dashboard
                    </Link>
                  ) : (
                    <div>
                      <button
                        onClick={() => setChildDropOpen((v) => !v)}
                        className="w-full flex items-center justify-between gap-2 px-4 py-3 rounded-2xl hover:bg-[#EAF9F6] text-[14px] font-medium text-[#10878B]"
                      >
                        <span className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4" />
                          Child's Dashboard
                        </span>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${childDropOpen ? "rotate-90" : ""}`} />
                      </button>
                      {childDropOpen && (
                        <div className="ml-3 mt-0.5 flex flex-col gap-0.5">
                          {mockChildren.map((child) => (
                            <Link
                              key={child.id}
                              to={`/dashboard/kid?childId=${child.id}`}
                              onClick={() => { setChildDropOpen(false); setProfileOpen(false); }}
                              className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl hover:bg-[#EAF9F6] text-[13px] font-semibold text-[#0B3C49]"
                            >
                              <span className="w-7 h-7 rounded-full bg-[#CFE7E8] flex items-center justify-center text-[11px] font-black text-[#10878B] shrink-0">
                                {child.avatar}
                              </span>
                              {child.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="h-px bg-[#F1F1F1] my-2" />

                  <button
                    onClick={() => { logout(); navigate("/signin"); }}
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-2xl hover:bg-red-50 text-[14px] font-medium text-[#EF4444]"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign out
                  </button>
                </div>
              )}
            </div>

            {/* MOBILE MENU */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden w-10 h-10 rounded-full border border-[#E5E7EB] grid place-items-center"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* MOBILE NAV */}
        {mobileOpen && (
          <div className="lg:hidden py-4 border-t border-[#F1F1F1] flex flex-col gap-2">
            {navItems.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3 rounded-2xl hover:bg-[#F8FAFA] ${navLinkBase} ${active ? navLinkActive : navLinkInactive}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </header>
  );
}

export function MobileBottomNav() {
  return null;
}