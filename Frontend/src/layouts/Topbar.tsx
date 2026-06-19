import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Menu, Search, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";

const allSearchItems = [
  { label: "Total Users", category: "Stats", route: "/utilisateurs" },
  { label: "Today's Sessions", category: "Stats", route: "/sessions-live" },
  { label: "Shop Orders", category: "Stats", route: "/commandes" },
  { label: "Monthly Revenue", category: "Stats", route: "/paiements" },
  { label: "Revenue Analysis", category: "Charts", route: "/" },
  { label: "Plan Distribution", category: "Charts", route: "/" },
  { label: "User Growth", category: "Charts", route: "/" },
  { label: "Weekly Sessions", category: "Charts", route: "/" },
  { label: "Recent Activity", category: "Activity", route: "/" },
  { label: "Quick Actions", category: "Tools", route: "/" },
  { label: "Security Alerts", category: "Security", route: "/" },
  { label: "Recent Payments", category: "Payments", route: "/paiements" },
  { label: "Pending Validations", category: "Content", route: "/" },
  { label: "Platform Status", category: "System", route: "/" },
  { label: "Add User", category: "Actions", route: "/utilisateurs" },
  { label: "Create Program", category: "Actions", route: "/" },
  { label: "New Session", category: "Actions", route: "/sessions-live" },
  { label: "Publish Announcement", category: "Actions", route: "/" },
];

export function Topbar({
  title,
  onMenu,
}: {
  title: string;
  onMenu: () => void;
}) {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const filtered =
    query.trim().length > 1
      ? allSearchItems
          .filter(
            (i) =>
              i.label.toLowerCase().includes(query.toLowerCase()) ||
              i.category.toLowerCase().includes(query.toLowerCase())
          )
          .slice(0, 8)
      : [];

  const handleSelect = (route: string) => {
    setQuery("");
    setFocused(false);
    navigate(route);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button
          onClick={onMenu}
          className="rounded-md p-2 hover:bg-muted lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex-1">
          <h1 className="text-[22px] font-bold tracking-tight text-foreground">
            {title}
          </h1>
        </div>

        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <input
            type="search"
            placeholder="Rechercher…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 150)}
            className="h-10 w-72 rounded-full border border-border bg-card pl-10 pr-10 text-sm shadow-soft outline-none transition-all placeholder:text-muted-foreground focus:w-80 focus:border-teal/50 focus:ring-2 focus:ring-teal/15"
          />

          {query && (
            <button
              onMouseDown={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition hover:text-foreground"
            >
              ✕
            </button>
          )}

          {focused && filtered.length > 0 && (
            <div className="absolute top-full z-50 mt-2 w-80 overflow-hidden rounded-3xl border border-border bg-card shadow-xl">
              {filtered.map((item, i) => (
                <button
                  key={i}
                  onMouseDown={() => handleSelect(item.route)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-muted"
                >
                  <span className="font-semibold text-foreground">
                    {item.label}
                  </span>

                  <span className="rounded-full bg-teal/10 px-2 py-1 text-[11px] font-semibold text-teal">
                    {item.category}
                  </span>
                </button>
              ))}
            </div>
          )}

          {focused &&
            query.trim().length > 1 &&
            filtered.length === 0 && (
              <div className="absolute top-full z-50 mt-2 w-80 rounded-3xl border border-border bg-card px-4 py-3 text-sm shadow-xl">
                <span className="text-muted-foreground">
                  No results for "{query}"
                </span>
              </div>
            )}
        </div>

        <button className="relative grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-foreground shadow-soft transition hover:border-teal/40 hover:text-teal">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red ring-2 ring-card" />
        </button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-2 rounded-full border border-border bg-card p-1 pr-3 shadow-soft transition hover:border-teal/40">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://i.pravatar.cc/64?img=68" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-semibold sm:block">
                Admin
              </span>
              <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Profil</DropdownMenuItem>
            <DropdownMenuItem>Paramètres</DropdownMenuItem>
            <DropdownMenuItem>Facturation</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-red focus:text-red">
              Déconnexion
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}