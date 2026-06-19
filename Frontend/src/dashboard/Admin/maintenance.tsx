import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import { Activity, Server, HardDrive, Cpu, Database, Cloud, ShieldCheck } from "lucide-react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { Progress } from "../../components/ui-admin/progress";


const latency = Array.from({ length: 30 }).map((_, i) => ({ t: i, v: 20 + Math.round(Math.sin(i / 2) * 8 + Math.random() * 6) }));
const services = [
  { name: "API Gateway", st: "Opérationnel", tone: "green" as const, up: "99.98%", lat: "12 ms" },
  { name: "Base de données", st: "Opérationnel", tone: "green" as const, up: "99.99%", lat: "8 ms" },
  { name: "Streaming Live", st: "Dégradé", tone: "yellow" as const, up: "98.2%", lat: "210 ms" },
  { name: "Stockage CDN", st: "Opérationnel", tone: "green" as const, up: "99.95%", lat: "32 ms" },
  { name: "Service Email", st: "Opérationnel", tone: "green" as const, up: "100%", lat: "—" },
  { name: "Webhook Stripe", st: "Opérationnel", tone: "green" as const, up: "99.92%", lat: "—" },
];
const logs = [
  { t: "14:32", who: "auth.service", msg: "3 tentatives de connexion suspectes (IP: 41.62.x.x)", tone: "red" as const },
  { t: "13:08", who: "backup.daemon", msg: "Sauvegarde nocturne complétée (4.2 Go)", tone: "green" as const },
  { t: "12:45", who: "api.gateway", msg: "Rate limit dépassé pour client #4821", tone: "yellow" as const },
  { t: "11:12", who: "billing.cron", msg: "Renouvellements traités: 142 succès / 3 échecs", tone: "teal" as const },
  { t: "09:30", who: "system", msg: "Mise à jour de sécurité appliquée v2.18.4", tone: "green" as const },
];

function Maintenance() {
  return (
    <DashboardLayout title="Maintenance & Sécurité">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Uptime (30j)" value="99.97%" delta={0.04} tone="green" icon={Activity} />
        <StatCard label="Latence moy." value="34 ms" delta={-4.2} tone="teal" icon={Server} />
        <StatCard label="Stockage" value="68%" delta={2.1} tone="yellow" icon={HardDrive} />
        <StatCard label="CPU moy." value="42%" delta={-1.3} tone="red" icon={Cpu} />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <SectionCard title="Latence API (30 min)" className="xl:col-span-2">
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={latency}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 210)" vertical={false} />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Line dataKey="v" stroke="var(--teal)" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Utilisation des ressources">
          {[
            { l: "CPU", v: 42, icon: Cpu, tone: "teal" },
            { l: "Mémoire", v: 64, icon: Server, tone: "green" },
            { l: "Stockage", v: 68, icon: HardDrive, tone: "yellow" },
            { l: "Bande passante", v: 31, icon: Cloud, tone: "red" },
          ].map(r => (
            <div key={r.l} className="mb-4 last:mb-0">
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="flex items-center gap-2"><r.icon className="h-4 w-4 text-muted-foreground" /> {r.l}</span>
                <span className="font-bold">{r.v}%</span>
              </div>
              <Progress value={r.v} className="h-2" />
            </div>
          ))}
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <SectionCard title="État des services">
          <ul className="space-y-3">
            {services.map(s => (
              <li key={s.name} className="flex items-center justify-between rounded-xl border border-border/70 p-3">
                <div className="flex items-center gap-3">
                  <div className={`grid h-9 w-9 place-items-center rounded-lg bg-${s.tone}/15 text-${s.tone}`}>
                    <Database className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">Uptime {s.up} · {s.lat}</div>
                  </div>
                </div>
                <Pill tone={s.tone}>{s.st}</Pill>
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard title="Journaux système">
          <ul className="space-y-2.5">
            {logs.map((l, i) => (
              <li key={i} className="flex items-start gap-3 rounded-xl bg-muted/40 p-3 text-sm">
                <ShieldCheck className={`mt-0.5 h-4 w-4 text-${l.tone}`} />
                <div className="flex-1">
                  <div className="font-medium">{l.msg}</div>
                  <div className="text-xs text-muted-foreground">{l.who} · {l.t}</div>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}

export default Maintenance;
