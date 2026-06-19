import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Search, Filter, Plus,
  Users as UsersIcon, UserCheck, UserX, UserPlus,
  Pencil, Trash2, Eye, X, Mail, Shield, CreditCard, Clock,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui-admin/avatar";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter,
} from "../../components/ui-admin/dialog";
import { Input } from "../../components/ui-admin/input";
import { Label } from "../../components/ui-admin/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../../components/ui-admin/select";
import { Button } from "../../components/ui-admin/button";

// ─── Qabas Design Tokens (from Dashboard) ────────────────────────────────────
const Q = {
  oceanTeal:   "#10878B",
  warmGold:    "#EFC358",
  coralOrange: "#F26649",
  softMint:    "#4BBD97",
  offWhite:    "#F2F7F8",
  paleTeal:    "#D6E8EB",
  mutedTeal:   "#B0C4C8",
  slateTeal:   "#4A6E75",
  deepBlue:    "#0B3C49",
  teal20:      "rgba(16,135,139,0.12)",
};


type Status = "active" | "pending" | "suspended";
type User = {
  id: number; name: string; email: string; role: string;
  plan: string; status: Status; last: string; avatar: string;
};

const seed: User[] = [
  { id: 1, name: "Aïcha Mohamed",  email: "aicha@qabas.io",   role: "Teacher",   plan: "Premium", status: "active",    last: "5 min ago",    avatar: "https://i.pravatar.cc/64?img=47" },
  { id: 2, name: "Omar Khaled",    email: "omar@parents.fr",   role: "Parent",    plan: "Family",  status: "active",    last: "12 min ago",   avatar: "https://i.pravatar.cc/64?img=12" },
  { id: 3, name: "Sara Ahmed",     email: "sara@qabas.io",     role: "Moderator", plan: "—",       status: "pending",   last: "Yesterday",    avatar: "https://i.pravatar.cc/64?img=49" },
  { id: 4, name: "Hamza Zaroun",   email: "hamza@kid.io",      role: "Student",   plan: "—",       status: "active",    last: "2 days ago",   avatar: "https://i.pravatar.cc/64?img=14" },
  { id: 5, name: "Lina Karim",     email: "lina@kid.io",       role: "Student",   plan: "Premium", status: "suspended", last: "7 days ago",   avatar: "https://i.pravatar.cc/64?img=45" },
  { id: 6, name: "Fatima Z.",      email: "fatima@parents.fr", role: "Parent",    plan: "School",  status: "active",    last: "1 hour ago",   avatar: "https://i.pravatar.cc/64?img=44" },
  { id: 7, name: "Karim Habibi",   email: "karim@qabas.io",    role: "Teacher",   plan: "Premium", status: "active",    last: "30 min ago",   avatar: "https://i.pravatar.cc/64?img=15" },
  { id: 8, name: "Mariam Saadi",   email: "mariam@qabas.io",   role: "Admin",     plan: "—",       status: "active",    last: "3 min ago",    avatar: "https://i.pravatar.cc/64?img=48" },
];

function StatusPill({ s }: { s: Status }) {
  if (s === "active")    return <Pill tone="green">Active</Pill>;
  if (s === "pending")   return <Pill tone="yellow">Pending</Pill>;
  return <Pill tone="red">Suspended</Pill>;
}

/* ── View Profile Dialog ── */
function ViewDialog({ user, open, onClose }: { user: User | null; open: boolean; onClose: () => void }) {
  if (!user) return null;
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[420px] rounded-2xl p-0 overflow-hidden">
        <div className="relative h-24" style={{ background: `linear-gradient(135deg, ${Q.oceanTeal}cc, ${Q.oceanTeal}4d)` }}>
          <button onClick={onClose} className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/20 text-white hover:bg-black/35 transition">
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="absolute -bottom-8 left-6">
            <Avatar className="h-16 w-16 ring-4 ring-background shadow-lg">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-xl font-bold text-white" style={{ background: Q.oceanTeal }}>{user.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="px-6 pt-11 pb-6">
          <div className="mb-4">
            <h2 className="text-lg font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>{user.name}</h2>
            <p className="text-sm" style={{ color: Q.mutedTeal }}>{user.email}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <InfoTile icon={Shield}   label="Role"            value={user.role} />
            <InfoTile icon={CreditCard} label="Plan"          value={user.plan} />
            <InfoTile icon={Clock}    label="Last Login"      value={user.last} />
            <InfoTile icon={Mail}     label="Status"
              value={user.status === "active" ? "Active" : user.status === "pending" ? "Pending" : "Suspended"}
              valueColor={user.status === "active" ? Q.softMint : user.status === "pending" ? Q.warmGold : Q.coralOrange}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoTile({ icon: Icon, label, value, valueColor }: {
  icon: any; label: string; value: string; valueColor?: string;
}) {
  return (
    <div className="flex items-start gap-2.5 rounded-xl px-3 py-2.5" style={{ background: Q.offWhite }}>
      <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: Q.oceanTeal }} />
      <div>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>{label}</div>
        <div style={{ marginTop: 2, fontSize: 13, fontWeight: 700, color: valueColor ?? Q.deepBlue, fontFamily: "'Nunito', sans-serif" }}>{value}</div>
      </div>
    </div>
  );
}

/* ── Edit Dialog ── */
function EditDialog({ user, open, onClose, onSave }: {
  user: User | null; open: boolean; onClose: () => void; onSave: (updated: User) => void;
}) {
  const [form, setForm] = useState<Partial<User>>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  if (user && form.id !== user.id && !saving) setForm({ ...user });
  if (!user) return null;

  const handle = (key: keyof User) => (val: string) => setForm((f) => ({ ...f, [key]: val }));

  const submit = () => {
    if (!form.name?.trim() || !form.email?.trim()) return;
    setSaving(true);
    setTimeout(() => {
      onSave({ ...user, ...form } as User);
      setSaving(false); setSaved(true);
      setTimeout(() => { setSaved(false); onClose(); }, 700);
    }, 900);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[460px] rounded-2xl p-0 overflow-hidden">
        <div className="relative h-20" style={{ background: `linear-gradient(135deg, ${Q.warmGold}99, ${Q.warmGold}33)` }}>
          <button onClick={onClose} className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-black/20 hover:bg-black/30 transition" style={{ color: Q.deepBlue }}>
            <X className="h-3.5 w-3.5" />
          </button>
          <div className="absolute -bottom-7 left-6">
            <Avatar className="h-14 w-14 ring-4 ring-background shadow-md">
              <AvatarImage src={user.avatar} />
              <AvatarFallback className="text-lg font-bold text-white" style={{ background: Q.warmGold }}>{user.name[0]}</AvatarFallback>
            </Avatar>
          </div>
        </div>
        <div className="px-6 pt-10 pb-6">
          <h3 className="mb-4 text-base font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Edit Profile</h3>
          <div className="grid gap-3">
            <div className="grid gap-1.5">
              <Label style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.slateTeal }}>Full Name</Label>
              <Input value={form.name ?? ""} onChange={(e) => handle("name")(e.target.value)} placeholder="Full name" />
            </div>
            <div className="grid gap-1.5">
              <Label style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.slateTeal }}>Email</Label>
              <Input value={form.email ?? ""} onChange={(e) => handle("email")(e.target.value)} type="email" placeholder="email@qabas.io" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-1.5">
                <Label style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.slateTeal }}>Role</Label>
                <Select value={form.role ?? user.role} onValueChange={handle("role")}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Admin">Admin</SelectItem>
                    <SelectItem value="Teacher">Teacher</SelectItem>
                    <SelectItem value="Parent">Parent</SelectItem>
                    <SelectItem value="Student">Student</SelectItem>
                    <SelectItem value="Moderator">Moderator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-1.5">
                <Label style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.slateTeal }}>Plan</Label>
                <Select value={form.plan ?? user.plan} onValueChange={handle("plan")}>
                  <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Premium">Premium</SelectItem>
                    <SelectItem value="Family">Family</SelectItem>
                    <SelectItem value="School">School</SelectItem>
                    <SelectItem value="—">—</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid gap-1.5">
              <Label style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.slateTeal }}>Status</Label>
              <Select value={form.status ?? user.status} onValueChange={handle("status")}>
                <SelectTrigger className="w-full"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="outline" onClick={onClose} disabled={saving}>Cancel</Button>
            <Button
              className="min-w-[100px] text-white transition-all"
              style={{ background: Q.oceanTeal }}
              onClick={submit}
              disabled={saving || saved}
            >
              {saved ? "✓ Saved" : saving ? "Saving…" : "Save"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ── Delete Confirm Dialog ── */
function DeleteDialog({ user, open, onClose, onConfirm }: {
  user: User | null; open: boolean; onClose: () => void; onConfirm: () => void;
}) {
  const [deleting, setDeleting] = useState(false);
  if (!user) return null;

  const confirm = () => {
    setDeleting(true);
    setTimeout(() => { onConfirm(); setDeleting(false); onClose(); }, 800);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[380px] rounded-2xl">
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-full" style={{ background: "rgba(242,102,73,0.10)" }}>
            <Trash2 className="h-6 w-6" style={{ color: Q.coralOrange }} />
          </div>
          <div>
            <h3 className="text-base font-bold" style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Delete User</h3>
            <p className="mt-1 text-sm" style={{ color: Q.slateTeal }}>
              Are you sure you want to delete{" "}
              <span className="font-bold" style={{ color: Q.deepBlue }}>{user.name}</span>?
              This action cannot be undone.
            </p>
          </div>
          <div className="flex w-full gap-2 pt-1">
            <Button variant="outline" className="flex-1" onClick={onClose} disabled={deleting}>Cancel</Button>
            <Button
              className="flex-1 text-white transition-colors"
              style={{ background: Q.coralOrange }}
              onClick={confirm}
              disabled={deleting}
            >
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ── Main Page ── */
function UsersPage() {
  const [users, setUsers] = useState<User[]>(seed);
  const [q, setQ] = useState("");
  const [role, setRole] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [addOpen, setAddOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 6;

  const [viewUser,   setViewUser]   = useState<User | null>(null);
  const [editUser,   setEditUser]   = useState<User | null>(null);
  const [deleteUser, setDeleteUser] = useState<User | null>(null);

  // Derived counts from live users array
  const totalCount     = users.length;
  const activeCount    = users.filter(u => u.status === "active").length;
  const pendingCount   = users.filter(u => u.status === "pending").length;
  const suspendedCount = users.filter(u => u.status === "suspended").length;

  const filtered = users.filter((u) =>
    (q === "" || u.name.toLowerCase().includes(q.toLowerCase()) || u.email.toLowerCase().includes(q.toLowerCase())) &&
    (role === "all" || u.role === role) &&
    (statusFilter === "all" || u.status === statusFilter)
  );
  const pageItems  = filtered.slice((page - 1) * perPage, page * perPage);
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));

  return (
    <DashboardLayout
      title="Users"
    >
      {/* ── Welcome bar ── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 700, fontSize: 20, color: Q.slateTeal }}>
         Manage users, assign roles, and keep your community organized and secure.
        </div>
      </div>

      {/* ── Stat Cards ── */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total",     value: String(totalCount),     delta: 12.4, tone: "teal",   icon: UsersIcon },
          { label: "Active",    value: String(activeCount),    delta: 8.2,  tone: "green",  icon: UserCheck },
          { label: "Pending",   value: String(pendingCount),   delta: 2.1,  tone: "yellow", icon: UserPlus  },
          { label: "Suspended", value: String(suspendedCount), delta: -4.5, tone: "red",    icon: UserX     },
        ].map((card) => (
          <motion.div
            key={card.label}
            whileHover={{ scale: 1.04, y: -3 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <StatCard label={card.label} value={card.value} delta={card.delta} tone={card.tone as any} icon={card.icon} />
          </motion.div>
        ))}
      </div>

      <SectionCard className="mt-6">
        {/* ── Toolbar ── */}
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setPage(1); }}
              placeholder="Search by name or email…"
              className="h-10 w-full rounded-full border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-teal/50 focus:ring-2 focus:ring-teal/15"
            />
          </div>

          <Select value={role} onValueChange={(v) => { setRole(v); setPage(1); }}>
            <SelectTrigger className="h-10 w-[160px] rounded-full">
              <Filter className="mr-2 h-3.5 w-3.5" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={6} className="z-[9999]">
              <SelectItem value="all">All roles</SelectItem>
              <SelectItem value="Admin">Admin</SelectItem>
              <SelectItem value="Teacher">Teacher</SelectItem>
              <SelectItem value="Parent">Parent</SelectItem>
              <SelectItem value="Student">Student</SelectItem>
              <SelectItem value="Moderator">Moderator</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={(v) => { setStatusFilter(v); setPage(1); }}>
            <SelectTrigger className="h-10 w-[160px] rounded-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent position="popper" sideOffset={6} className="z-[9999]">
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="suspended">Suspended</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button className="h-10 rounded-full text-white" style={{ background: Q.oceanTeal }}>
                <Plus className="mr-1.5 h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[460px] rounded-2xl">
              <DialogHeader>
                <DialogTitle style={{ fontFamily: "'Nunito', sans-serif", color: Q.deepBlue }}>Add a User</DialogTitle>
              </DialogHeader>
              <div className="grid gap-3 py-2">
                <div className="grid gap-1.5">
                  <Label>Full name</Label>
                  <Input id="add-name" placeholder="Aïcha Mohamed" />
                </div>
                <div className="grid gap-1.5">
                  <Label>Email</Label>
                  <Input id="add-email" type="email" placeholder="user@qabas.io" />
                </div>
                <div className="grid gap-1.5">
                  <Label>Role</Label>
                  <Select defaultValue="Teacher">
                    <SelectTrigger className="w-full h-10"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Teacher">Teacher</SelectItem>
                      <SelectItem value="Parent">Parent</SelectItem>
                      <SelectItem value="Student">Student</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <p id="add-error" className="hidden text-sm font-medium" style={{ color: Q.coralOrange }}>
                Please fill in name and email.
              </p>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
                <Button
                  className="text-white"
                  style={{ background: Q.oceanTeal }}
                  onClick={(e) => {
                    const name  = document.getElementById("add-name")  as HTMLInputElement;
                    const email = document.getElementById("add-email") as HTMLInputElement;
                    const error = document.getElementById("add-error");
                    if (!name.value.trim() || !email.value.trim()) { error?.classList.remove("hidden"); return; }
                    error?.classList.add("hidden");
                    const btn = e.currentTarget;
                    btn.textContent = "Creating…"; btn.setAttribute("disabled", "true");
                    setTimeout(() => {
                      btn.textContent = "✓ Created";
                      setTimeout(() => {
                        setAddOpen(false); btn.textContent = "Create"; btn.removeAttribute("disabled");
                        name.value = ""; email.value = "";
                      }, 800);
                    }, 1000);
                  }}
                >Create</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* ── Table ── */}
        <div className="overflow-x-auto -mx-2">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: "0.07em", color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }} className="text-left">
                <th className="px-3 py-3 font-semibold">User</th>
                <th className="px-3 py-3 font-semibold">Role</th>
                <th className="px-3 py-3 font-semibold">Plan</th>
                <th className="px-3 py-3 font-semibold">Status</th>
                <th className="px-3 py-3 font-semibold">Last Login</th>
                <th className="px-3 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((u) => (
                <motion.tr
                  key={u.id}
                  whileHover={{ backgroundColor: "rgba(16,135,139,0.04)", x: 2 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  className="border-t border-border/70"
                  style={{ cursor: "default" }}
                >
                  <td className="px-3 py-3.5">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={u.avatar} />
                        <AvatarFallback>{u.name[0]}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold" style={{ color: Q.deepBlue, fontFamily: "'Nunito', sans-serif" }}>{u.name}</div>
                        <div style={{ fontSize: 12, color: Q.mutedTeal }}>{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-3.5"><Pill tone="teal">{u.role}</Pill></td>
                  <td className="px-3 py-3.5 text-muted-foreground">{u.plan}</td>
                  <td className="px-3 py-3.5"><StatusPill s={u.status} /></td>
                  <td className="px-3 py-3.5 text-muted-foreground">{u.last}</td>
                  <td className="px-3 py-3.5">
                    <div className="flex justify-end gap-1.5">
                      {/* View */}
                      <motion.button
                        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                        title="View profile"
                        className="grid h-8 w-8 place-items-center rounded-lg"
                        style={{ background: Q.teal20, color: Q.oceanTeal }}
                        onClick={() => setViewUser(u)}
                      >
                        <Eye className="h-4 w-4" />
                      </motion.button>

                      {/* Edit */}
                      <motion.button
                        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                        title="Edit"
                        className="grid h-8 w-8 place-items-center rounded-lg"
                        style={{ background: "rgba(239,195,88,0.15)", color: Q.warmGold }}
                        onClick={() => setEditUser(u)}
                      >
                        <Pencil className="h-4 w-4" />
                      </motion.button>

                      {/* Delete */}
                      <motion.button
                        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.92 }}
                        transition={{ type: "spring", stiffness: 380, damping: 22 }}
                        title="Delete"
                        className="grid h-8 w-8 place-items-center rounded-lg"
                        style={{ background: "rgba(242,102,73,0.10)", color: Q.coralOrange }}
                        onClick={() => setDeleteUser(u)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
              {pageItems.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-16 text-center" style={{ color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* ── Pagination ── */}
        <div className="mt-4 flex items-center justify-between text-sm" style={{ color: Q.mutedTeal, fontFamily: "'Nunito', sans-serif" }}>
          <span>Showing {pageItems.length} of {filtered.length}</span>
          <div className="flex gap-1.5">
            {Array.from({ length: totalPages }).map((_, i) => (
              <motion.button
                key={i}
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}
                onClick={() => setPage(i + 1)}
                className="h-8 w-8 rounded-lg text-xs font-semibold"
                style={{
                  background: page === i + 1 ? Q.oceanTeal : "var(--muted)",
                  color: page === i + 1 ? "#fff" : Q.deepBlue,
                  border: "none", cursor: "pointer",
                  fontFamily: "'Nunito', sans-serif", fontWeight: 700,
                }}
              >
                {i + 1}
              </motion.button>
            ))}
          </div>
        </div>
      </SectionCard>

      {/* ── Dialogs ── */}
      <ViewDialog   user={viewUser}   open={!!viewUser}   onClose={() => setViewUser(null)} />
      <EditDialog
        user={editUser} open={!!editUser} onClose={() => setEditUser(null)}
        onSave={(updated) => { setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u))); setEditUser(null); }}
      />
      <DeleteDialog
        user={deleteUser} open={!!deleteUser} onClose={() => setDeleteUser(null)}
        onConfirm={() => { setUsers((prev) => prev.filter((u) => u.id !== deleteUser?.id)); setDeleteUser(null); }}
      />
    </DashboardLayout>
  );
}

export default UsersPage;
