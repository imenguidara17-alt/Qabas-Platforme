import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { useState } from "react";
import {
  Shield, GraduationCap, Users, Baby, Eye, Plus,
  Pencil, Trash2, X, CheckCircle, XCircle, AlertCircle,
  BookOpen, DollarSign, FileText, Key,
} from "lucide-react";
import { Button } from "../../components/ui-admin/button";
import { motion } from "framer-motion";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "../../components/ui-admin/dialog";
import { Input } from "../../components/ui-admin/input";
import { Label } from "../../components/ui-admin/label";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "../../components/ui-admin/select";


/* ─────────────────────────────────────────────
   Types
───────────────────────────────────────────── */
type Perms = {
  users:    { view: boolean; create: boolean; edit: boolean; delete: boolean };
  content:  { view: boolean; create: boolean; edit: boolean; delete: boolean };
  payments: { view: boolean; create: boolean; edit: boolean; delete: boolean };
  reports:  { view: boolean; export: boolean };
  settings: { view: boolean; edit: boolean };
};

type Role = { id: string; name: string; description: string; permissions: Perms };

type OverviewRole = {
  name: string;
  icon: React.ElementType;
  tone: "teal" | "green" | "yellow" | "red";
  count: number;
  desc: string;
};

/* ─────────────────────────────────────────────
   Static data
───────────────────────────────────────────── */
const OVERVIEW_ROLES: OverviewRole[] = [
  { name: "Admin",     icon: Shield,        tone: "teal",   count: 8,     desc: "Operations management" },
  { name: "Teacher",   icon: GraduationCap, tone: "green",  count: 186,   desc: "Content creation & courses" },
  { name: "Parent",    icon: Users,         tone: "yellow", count: 12480, desc: "Children progress tracking" },
  { name: "Student",   icon: Baby,          tone: "teal",   count: 36044, desc: "Learning" },
  { name: "Moderator", icon: Eye,           tone: "yellow", count: 14,    desc: "Content moderation" },
];

const BASE_PERMS: Perms = {
  users:    { view: true,  create: false, edit: false, delete: false },
  content:  { view: true,  create: false, edit: false, delete: false },
  payments: { view: false, create: false, edit: false, delete: false },
  reports:  { view: false, export: false },
  settings: { view: false, edit: false },
};

const TEMPLATES: Record<string, Partial<Perms>> = {
  Teacher:  {
    content:  { view: true, create: true,  edit: true,  delete: false },
    users:    { view: true, create: false, edit: false, delete: false },
    payments: { view: false, create: false, edit: false, delete: false },
  },
  Parent: {
    users:    { view: true, create: false, edit: false, delete: false },
    content:  { view: true, create: false, edit: false, delete: false },
    payments: { view: true, create: false, edit: false, delete: false },
  },
  Student: {
    users:    { view: false, create: false, edit: false, delete: false },
    content:  { view: true,  create: false, edit: false, delete: false },
    payments: { view: false, create: false, edit: false, delete: false },
  },
  Moderator: {
    content: { view: true,  create: false, edit: true,  delete: true  },
    users:   { view: true,  create: false, edit: false, delete: false },
    reports: { view: true,  export: false },
  },
};

const ADMIN_PERMS: Perms = {
  users:    { view: true, create: true, edit: true, delete: true },
  content:  { view: true, create: true, edit: true, delete: true },
  payments: { view: true, create: true, edit: true, delete: true },
  reports:  { view: true, export: true },
  settings: { view: true, edit: true },
};

const INITIAL_ROLES: Role[] = [
  { id: "admin",     name: "Admin",     description: "Full access to all platform operations",         permissions: ADMIN_PERMS },
  { id: "teacher",   name: "Teacher",   description: "Can manage content and view users",              permissions: { ...BASE_PERMS, ...TEMPLATES.Teacher   } as Perms },
  { id: "parent",    name: "Parent",    description: "Can view children's progress and make payments", permissions: { ...BASE_PERMS, ...TEMPLATES.Parent    } as Perms },
  { id: "student",   name: "Student",   description: "Can access learning content",                    permissions: { ...BASE_PERMS, ...TEMPLATES.Student   } as Perms },
  { id: "moderator", name: "Moderator", description: "Can moderate content and users",                 permissions: { ...BASE_PERMS, ...TEMPLATES.Moderator } as Perms },
];

const CATEGORIES = [
  { key: "users",    label: "Users",    icon: Users    },
  { key: "content",  label: "Content",  icon: BookOpen },
  { key: "payments", label: "Payments", icon: DollarSign },
  { key: "reports",  label: "Reports",  icon: FileText },
  { key: "settings", label: "Settings", icon: SettingsIcon },
] as const;

const PERMS_LIST = [
  { key: "view",   label: "View",   icon: Eye },
  { key: "create", label: "Create", icon: Plus,     showFor: ["users", "content", "payments"] },
  { key: "edit",   label: "Edit",   icon: Pencil,   showFor: ["users", "content", "payments", "settings"] },
  { key: "delete", label: "Delete", icon: Trash2,   showFor: ["users", "content", "payments"] },
  { key: "export", label: "Export", icon: FileText, showFor: ["reports"] },
];

/* ─────────────────────────────────────────────
   Small helpers
───────────────────────────────────────────── */
function SettingsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );
}

function getPermVal(role: Role, cat: string, perm: string): boolean {
  return (role.permissions as any)[cat]?.[perm] ?? false;
}

function buildPerms(base: string): Perms {
  const p: Perms = JSON.parse(JSON.stringify(BASE_PERMS));
  if (TEMPLATES[base]) Object.assign(p, JSON.parse(JSON.stringify(TEMPLATES[base])));
  return p;
}

/* ─────────────────────────────────────────────
   Action icon buttons
───────────────────────────────────────────── */
function ActionIcons({ onView, onEdit, onDelete }: { onView: () => void; onEdit: () => void; onDelete: () => void }) {
  return (
    <div className="flex items-center gap-2 shrink-0">
      <button onClick={onView} title="View permissions"
        className="grid h-9 w-9 place-items-center rounded-full bg-teal/10 text-teal hover:bg-teal/20 transition-all hover:scale-105 shadow-sm">
        <Eye className="h-4 w-4" />
      </button>
      <button onClick={onEdit} title="Edit"
        className="grid h-9 w-9 place-items-center rounded-full bg-amber-50 text-amber-400 hover:bg-amber-100 transition-all hover:scale-105 shadow-sm">
        <Pencil className="h-4 w-4" />
      </button>
      <button onClick={onDelete} title="Delete"
        className="grid h-9 w-9 place-items-center rounded-full bg-red-50 text-red-400 hover:bg-red-100 transition-all hover:scale-105 shadow-sm">
        <Trash2 className="h-4 w-4" />
      </button>
    </div>
  );
}

function Pill({ tone, children }: { tone: "teal" | "green" | "yellow" | "red"; children: React.ReactNode }) {
  const toneClasses: Record<string, string> = {
    teal: "bg-teal/10 text-teal",
    green: "bg-emerald/10 text-emerald-500",
    yellow: "bg-amber/10 text-amber-500",
    red: "bg-red-100 text-red-500",
  };

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}

/* ─────────────────────────────────────────────
   Permission confirm dialog
───────────────────────────────────────────── */
function PermissionConfirmDialog({ open, onClose, onConfirm, roleName, action, resource, enabling }: {
  open: boolean; onClose: () => void; onConfirm: () => void;
  roleName: string; action: string; resource: string; enabling: boolean;
}) {
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[390px] rounded-2xl">
        <div className="flex flex-col items-center gap-4 py-2 text-center">
          <div className={`grid h-14 w-14 place-items-center rounded-full ${enabling ? "bg-teal/10" : "bg-red-500/10"}`}>
            <AlertCircle className={`h-6 w-6 ${enabling ? "text-teal" : "text-red-500"}`} />
          </div>
          <div>
            <h3 className="text-base font-bold text-foreground">Confirm Permission Change</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Are you sure you want to{" "}
              <span className={`font-semibold ${enabling ? "text-teal" : "text-red-500"}`}>
                {enabling ? "enable" : "remove"}
              </span>{" "}
              <span className="font-semibold text-foreground">{action}</span> on{" "}
              <span className="font-semibold text-foreground">{resource}</span> for the{" "}
              <span className="font-semibold text-foreground">{roleName}</span> role?
            </p>
          </div>
          <div className="flex w-full gap-2 pt-1">
            <Button variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button
              className={`flex-1 text-white ${enabling ? "bg-teal hover:bg-teal/90" : "bg-red-500 hover:bg-red-600"}`}
              onClick={onConfirm}
            >
              Yes, {enabling ? "Enable" : "Remove"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────────────────────────────────────
   Per-role permission dialog (from overview Eye button)
───────────────────────────────────────────── */
function PermissionRoleDialog({ role, onUpdatePermission, onClose }: {
  role: Role;
  onUpdatePermission: (roleId: string, category: string, permission: string, value: boolean) => void;
  onClose: () => void;
}) {
  const [confirm, setConfirm] = useState<{
    category: string; permission: string; value: boolean; enabling: boolean;
  } | null>(null);

  return (
    <Dialog open onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[560px] rounded-2xl p-0 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <div>
            <h2 className="font-bold text-base text-foreground">{role.name} — Permissions</h2>
            <p className="text-xs text-muted-foreground mt-0.5">{role.description}</p>
          </div>
          <button onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-full bg-muted hover:bg-muted/70 transition-colors">
            <X className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>

        <div className="px-6 py-4 overflow-y-auto max-h-[70vh]">
          {CATEGORIES.map((cat) => (
            <div key={cat.key} className="mb-5">
              <div className="flex items-center gap-2 mb-2">
                <cat.icon className="h-3.5 w-3.5 text-teal" />
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{cat.label}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {PERMS_LIST.map((perm) => {
                  if (perm.showFor && !perm.showFor.includes(cat.key)) return null;
                  const value = getPermVal(role, cat.key, perm.key);
                  return (
                    <button key={perm.key}
                      onClick={() => setConfirm({ category: cat.key, permission: perm.key, value: !value, enabling: !value })}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-all border ${
                        value
                          ? "bg-teal/8 border-teal/25 text-teal"
                          : "bg-muted/30 border-border/50 text-muted-foreground hover:bg-muted/50"
                      }`}
                    >
                      {value
                        ? <CheckCircle className="h-4 w-4 shrink-0" />
                        : <XCircle className="h-4 w-4 shrink-0 opacity-40" />}
                      <perm.icon className="h-3.5 w-3.5 shrink-0" />
                      {perm.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {confirm && (
          <PermissionConfirmDialog
            open
            onClose={() => setConfirm(null)}
            onConfirm={() => {
              onUpdatePermission(role.id, confirm.category, confirm.permission, confirm.value);
              setConfirm(null);
            }}
            roleName={role.name}
            action={confirm.permission}
            resource={confirm.category}
            enabling={confirm.enabling}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────────────────────────────────────
   Full permission matrix (table view)
───────────────────────────────────────────── */
function PermissionMatrix({ roles, onUpdatePermission }: {
  roles: Role[];
  onUpdatePermission: (roleId: string, category: string, permission: string, value: boolean) => void;
}) {
  const [confirmState, setConfirmState] = useState<{
    roleId: string; roleName: string; category: string;
    permission: string; value: boolean; enabling: boolean;
  } | null>(null);

  const handleToggle = (role: Role, category: string, permission: string, currentValue: boolean) => {
    setConfirmState({
      roleId: role.id,
      roleName: role.name,
      category,
      permission,
      value: !currentValue,
      enabling: !currentValue,
    });
  };

  return (
    <div className="overflow-x-auto">
      <div style={{ minWidth: 700 }}>
        {/* Header row */}
        <div
          className="grid gap-1 mb-2"
          style={{ gridTemplateColumns: `180px repeat(${roles.length}, minmax(100px, 1fr))` }}
        >
          <div className="p-3 font-bold text-sm text-muted-foreground">Permissions / Roles</div>
          {roles.map((role) => (
            <div key={role.id} className="p-3 text-center font-semibold text-sm bg-muted/30 rounded-xl">
              {role.name}
            </div>
          ))}
        </div>

        {/* Category rows */}
        {CATEGORIES.map((category) => (
          <div key={category.key} className="mb-4">
            {/* Category label */}
            <div
              className="grid gap-1 mb-1"
              style={{ gridTemplateColumns: `180px repeat(${roles.length}, minmax(100px, 1fr))` }}
            >
              <div className="p-2 text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <category.icon className="h-3.5 w-3.5" />
                {category.label}
              </div>
              {roles.map((role) => (
                <div key={role.id} className="p-2 border-b border-border/50" />
              ))}
            </div>

            {/* Permission rows */}
            {PERMS_LIST.map((perm) => {
              if (perm.showFor && !perm.showFor.includes(category.key)) return null;
              return (
                <div
                  key={perm.key}
                  className="grid gap-1 mb-1"
                  style={{ gridTemplateColumns: `180px repeat(${roles.length}, minmax(100px, 1fr))` }}
                >
                  <div className="p-2 text-sm text-foreground flex items-center gap-2">
                    <perm.icon className="h-3.5 w-3.5 text-muted-foreground" />
                    {perm.label}
                  </div>
                  {roles.map((role) => {
                    const value = getPermVal(role, category.key, perm.key);
                    return (
                      <div key={role.id} className="p-2 text-center">
                        <button
                          onClick={() => handleToggle(role, category.key, perm.key, value)}
                          className={`p-1 rounded-lg transition-all duration-200 hover:scale-110 ${
                            value ? "text-teal bg-teal/10" : "text-muted-foreground bg-muted/30"
                          }`}
                        >
                          {value
                            ? <CheckCircle className="h-5 w-5" />
                            : <XCircle className="h-5 w-5 opacity-50" />}
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {confirmState && (
        <PermissionConfirmDialog
          open
          onClose={() => setConfirmState(null)}
          onConfirm={() => {
            onUpdatePermission(confirmState.roleId, confirmState.category, confirmState.permission, confirmState.value);
            setConfirmState(null);
          }}
          roleName={confirmState.roleName}
          action={confirmState.permission}
          resource={confirmState.category}
          enabling={confirmState.enabling}
        />
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   New role dialog
───────────────────────────────────────────── */
function NewRoleDialog({ open, onClose, onAdd }: {
  open: boolean;
  onClose: () => void;
  onAdd: (role: Role, overview: OverviewRole) => void;
}) {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [base, setBase] = useState("Custom");

  const handleCreate = () => {
    if (!name.trim()) return;
    const id = `role_${Date.now()}`;
    const role: Role = {
      id,
      name: name.trim(),
      description: desc.trim() || `${name.trim()} role`,
      permissions: buildPerms(base),
    };
    const overview: OverviewRole = {
      name: name.trim(),
      icon: Shield,
      tone: "teal",
      count: 0,
      desc: desc.trim() || `${name.trim()} role`,
    };
    onAdd(role, overview);
    setName(""); setDesc(""); setBase("Custom");
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-[440px] rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 900 }}>
            New Role
          </DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Role Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Content Manager" className="rounded-xl" />
          </div>
          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Description (optional)</Label>
            <Input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Brief description" className="rounded-xl" />
          </div>
          <div className="grid gap-2">
            <Label className="text-sm font-semibold">Copy permissions from</Label>
            <Select value={base} onValueChange={setBase}>
              <SelectTrigger className="rounded-xl"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Custom">Custom (no permissions)</SelectItem>
                <SelectItem value="Teacher">Teacher</SelectItem>
                <SelectItem value="Parent">Parent</SelectItem>
                <SelectItem value="Student">Student</SelectItem>
                <SelectItem value="Moderator">Moderator</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button className="bg-teal text-white hover:bg-teal/90 rounded-xl" onClick={handleCreate}>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/* ─────────────────────────────────────────────
   Main page
───────────────────────────────────────────── */
function Roles() {
  /* Overview state */
  const [overviewRoles, setOverviewRoles] = useState<OverviewRole[]>(OVERVIEW_ROLES);
  const [overviewEdit,  setOverviewEdit]  = useState<OverviewRole | null>(null);
  const [overviewDelete, setOverviewDelete] = useState<OverviewRole | null>(null);
  const [editDesc, setEditDesc] = useState("");

  /* Roles / permission matrix state */
  const [roles, setRoles] = useState<Role[]>(INITIAL_ROLES);
  const [viewRole,    setViewRole]    = useState<Role | null>(null);
  const [newRoleOpen, setNewRoleOpen] = useState(false);

  /* Update a single permission (used by both the matrix and the per-role dialog) */
  const updatePermission = (roleId: string, category: string, permission: string, value: boolean) => {
    const patch = (r: Role): Role => {
      if (r.id !== roleId) return r;
      const p = JSON.parse(JSON.stringify(r.permissions));
      p[category][permission] = value;
      return { ...r, permissions: p };
    };
    setRoles((prev) => prev.map(patch));
    setViewRole((prev) => (prev ? patch(prev) : prev));
  };

  /* Find the matching Role for an OverviewRole (by name) */
  const findRole = (ovr: OverviewRole) =>
    roles.find((r) => r.name.toLowerCase() === ovr.name.toLowerCase()) ?? null;

  return (
    <DashboardLayout title="Roles & Permissions">

      {/* ── Page header ── */}
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Configure your team's role hierarchy and permissions.
        </p>
        <Button
          className="rounded-full bg-teal text-white hover:bg-teal/90"
          onClick={() => setNewRoleOpen(true)}
        >
          <Plus className="mr-1.5 h-4 w-4" /> New Role
        </Button>
      </div>

      {/* ── Overview cards ── */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 mb-10">
        {overviewRoles.map((r, i) => (
          <motion.div
            key={r.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{
              opacity: { duration: 0.3, ease: "easeOut", delay: i * 0.04 },
              y:       { type: "spring", stiffness: 300, damping: 20, delay: i * 0.04 },
              scale:   { type: "spring", stiffness: 300, damping: 20 },
            }}
          >
            <SectionCard>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`grid h-12 w-12 place-items-center rounded-2xl bg-${r.tone}/15 text-${r.tone}`}>
                    <r.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-[15px] font-bold">{r.name}</div>
                    <div className="text-xs text-muted-foreground">{r.desc}</div>
                  </div>
                </div>
                <Pill tone={r.tone}>{r.count.toLocaleString()} members</Pill>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{r.count.toLocaleString()} members</span>
                <ActionIcons
                  onView={() => {
                    const match = findRole(r);
                    if (match) setViewRole(match);
                  }}
                  onEdit={() => {
                    setOverviewEdit(r);
                    setEditDesc(r.desc);
                  }}
                  onDelete={() => setOverviewDelete(r)}
                />
              </div>
            </SectionCard>
          </motion.div>
        ))}
      </div>

      {/* ── Permission matrix ── */}
      <div className="flex items-center gap-2 mb-4">
        <Key className="h-5 w-5 text-teal" />
        <h2 className="text-lg font-bold" style={{ fontFamily: "'Nunito', sans-serif", fontWeight: 800 }}>
          Permission Matrix
        </h2>
      </div>
      <SectionCard className="p-4">
        <PermissionMatrix roles={roles} onUpdatePermission={updatePermission} />
      </SectionCard>

      {/* ══════════════════════════════════
          Dialogs
      ══════════════════════════════════ */}

      {/* New role */}
      <NewRoleDialog
        open={newRoleOpen}
        onClose={() => setNewRoleOpen(false)}
        onAdd={(role, overview) => {
          setRoles((prev) => [...prev, role]);
          setOverviewRoles((prev) => [...prev, overview]);
        }}
      />

      {/* Edit overview card */}
      {overviewEdit && (
        <Dialog open onOpenChange={(v) => !v && setOverviewEdit(null)}>
          <DialogContent className="sm:max-w-[420px] rounded-2xl">
            <DialogHeader>
              <DialogTitle className="font-bold text-lg">Edit — {overviewEdit.name}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3 py-3">
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Description</Label>
                <Input value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="rounded-xl" />
              </div>
              <div className="grid gap-1.5">
                <Label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Member Count</Label>
                <div className="flex h-10 items-center rounded-xl border border-border bg-muted/30 px-3 text-sm text-muted-foreground select-none">
                  {overviewEdit.count.toLocaleString()} members — updated automatically when users are added
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOverviewEdit(null)}>Cancel</Button>
              <Button className="bg-teal text-white hover:bg-teal/90 rounded-xl" onClick={() => {
                setOverviewRoles((prev) =>
                  prev.map((r) => r.name === overviewEdit.name ? { ...r, desc: editDesc } : r)
                );
                setOverviewEdit(null);
              }}>Save</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {/* Delete overview role */}
      {overviewDelete && (
        <Dialog open onOpenChange={(v) => !v && setOverviewDelete(null)}>
          <DialogContent className="sm:max-w-[380px] rounded-2xl">
            <div className="flex flex-col items-center gap-4 py-2 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-red-50">
                <Trash2 className="h-6 w-6 text-red-400" />
              </div>
              <div>
                <h3 className="text-base font-bold">Delete Role</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-foreground">{overviewDelete.name}</span>? This is irreversible.
                </p>
              </div>
              <div className="flex w-full gap-2 pt-1">
                <Button variant="outline" className="flex-1" onClick={() => setOverviewDelete(null)}>Cancel</Button>
                <Button className="flex-1 bg-red-500 text-white hover:bg-red-600" onClick={() => {
                  setOverviewRoles((prev) => prev.filter((r) => r.name !== overviewDelete.name));
                  setRoles((prev) => prev.filter((r) => r.name.toLowerCase() !== overviewDelete.name.toLowerCase()));
                  setOverviewDelete(null);
                }}>Delete</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Per-role permission dialog */}
      {viewRole && (
        <PermissionRoleDialog
          role={viewRole}
          onUpdatePermission={updatePermission}
          onClose={() => setViewRole(null)}
        />
      )}

    </DashboardLayout>
  );
}
export default Roles;
