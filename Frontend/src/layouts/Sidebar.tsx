import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  ShieldCheck,
  BookOpen,
  FileCheck2,
  Radio,
  Store,
  ShoppingBag,
  CreditCard,
  Repeat,
  BarChart3,
  Wrench,
  Bell,
  Settings,
  UserCircle,
  LogOut,
  X,
} from "lucide-react";

import { cn } from "../lib/utils";

const items = [
  { to: "/dashboard/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/dashboard/admin/users", label: "Users", icon: Users },
  { to: "/dashboard/admin/roles", label: "Roles & Permissions", icon: ShieldCheck },
  { to: "/dashboard/admin/programs", label: "Programs", icon: BookOpen },
  { to: "/dashboard/admin/content", label: "Content", icon: FileCheck2 },
  { to: "/dashboard/admin/sessions", label: "Live Sessions", icon: Radio },
  { to: "/dashboard/admin/boutique", label: "Shop", icon: Store },
  { to: "/dashboard/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
  { to: "/dashboard/admin/subscriptions", label: "Subscriptions", icon: Repeat },
  { to: "/dashboard/admin/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/dashboard/admin/maintenance", label: "Maintenance", icon: Wrench },
  { to: "/dashboard/admin/notifications", label: "Notifications", icon: Bell },
  { to: "/dashboard/admin/settings", label: "Settings", icon: Settings },
  { to: "/dashboard/admin/profile", label: "Profile", icon: UserCircle },
] as const;

export function Sidebar({
  open,
  onClose,
}: {
  open?: boolean;
  onClose?: () => void;
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleSignOut = () => {
    logout();
    navigate("/");
  };

  return (
    <>
      {open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#10878B] text-white shadow-2xl transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* LOGO */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 pt-6 pb-5">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo_blanc_Qabas.svg"
              alt="Qabas"
              className="h-12 w-auto object-contain select-none"
              draggable={false}
            />
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-white/70 transition hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* MENU */}
        <nav className="scrollbar-none flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1.5">
            {items.map(({ to, label, icon: Icon }) => {
              const active =
                to === "/dashboard/admin" ? pathname === "/dashboard/admin" : pathname.startsWith(to);

              return (
                <Link
                  key={to}
                  to={to}
                  onClick={onClose}
                  className={cn(
                    "group relative flex items-center gap-3 overflow-hidden rounded-2xl px-4 py-3 text-[14px] font-medium transition-all duration-300",
                    active
                      ? "bg-white/15 text-white shadow-lg"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="side-active"
                      className="absolute inset-0 rounded-2xl bg-white/10 ring-1 ring-white/10"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}

                  <Icon
                    className={cn(
                      "relative z-10 h-[18px] w-[18px] transition-transform duration-300 group-hover:scale-110",
                      active && "text-white"
                    )}
                  />

                  <span className="relative z-10">{label}</span>

                  {active && (
                    <div className="absolute right-3 h-2 w-2 rounded-full bg-white" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* FOOTER */}
        <div className="border-t border-white/10 px-3 py-4">
          <button onClick={handleSignOut} className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-[14px] font-semibold text-white/90 transition-all duration-300 hover:bg-red-500/20 hover:text-red-200">
            <LogOut className="h-[18px] w-[18px]" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}