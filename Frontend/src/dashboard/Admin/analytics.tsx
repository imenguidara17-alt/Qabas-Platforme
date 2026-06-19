import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip
} from "recharts";
import { Eye, Clock, Award, TrendingUp } from "lucide-react";


const engagement = Array.from({ length: 30 }).map((_, i) => ({
  d: `J${i + 1}`, sessions: 200 + Math.round(Math.sin(i / 3) * 60 + i * 4 + Math.random() * 40),
  duration: 18 + Math.round(Math.cos(i / 4) * 6 + Math.random() * 4),
}));
const retention = [{ s: "S0", v: 100 }, { s: "S1", v: 78 }, { s: "S2", v: 62 }, { s: "S3", v: 54 }, { s: "S4", v: 48 }, { s: "S5", v: 44 }, { s: "S6", v: 41 }];
const radar = [
  { topic: "Lecture", A: 85, B: 70 }, { topic: "Écriture", A: 72, B: 65 },
  { topic: "Récitation", A: 90, B: 78 }, { topic: "Vocabulaire", A: 68, B: 62 },
  { topic: "Grammaire", A: 60, B: 55 }, { topic: "Tajweed", A: 80, B: 72 },
];
const heatHours = Array.from({ length: 7 }, (_, d) => Array.from({ length: 12 }, (_, h) => ({ d, h, v: Math.round(Math.random() * 100) })));
const days = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];

function Analytics() {
  return (
    <DashboardLayout title="Analytics">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Views" value="284 K" delta={14.2} tone="teal" icon={Eye} />
        <StatCard label=" Avg Session Time " value="24 min" delta={8.4} tone="green" icon={Clock} />
        <StatCard label="User Satisfaction" value="68%" delta={3.6} tone="yellow" icon={Award} />
        <StatCard label="Security Incidents" value="44%" delta={-1.8} tone="red" icon={TrendingUp} />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-3">
        <SectionCard title="Engagement" className="xl:col-span-2">
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={engagement}>
                <defs>
                  <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--teal)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--teal)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="HEX : #4BBD97" vertical={false} />
                <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Area dataKey="sessions" stroke="var(--teal)" strokeWidth={2.5} fill="url(#ag)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Skills Overview">
          <div className="h-72">
            <ResponsiveContainer>
              <RadarChart data={radar}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="topic" tick={{ fontSize: 12, fill: "var(--muted-foreground)" }} />
                <PolarRadiusAxis tick={false} axisLine={false} />
                <Radar dataKey="A" stroke="var(--teal)" fill="var(--teal)" fillOpacity={0.4} />
                <Radar dataKey="B" stroke="var(--yellow)" fill="var(--yellow)" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <SectionCard title="Parent Complaints">
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={retention}>
                <CartesianGrid strokeDasharray="3 3" stroke="HEX : #4BBD97" vertical={false} />
                <XAxis dataKey="s" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Line dataKey="v" stroke="var(--green)" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>

        <SectionCard title="Activity Map">
          <div className="space-y-1.5">
            {heatHours.map((row, di) => (
              <div key={di} className="flex items-center gap-2">
                <div className="w-8 text-[11px] font-semibold text-muted-foreground">{days[di]}</div>
                <div className="flex flex-1 gap-1">
                  {row.map(c => (
                    <div key={`${c.d}-${c.h}`} className="h-6 flex-1 rounded"
                         style={{ background: `oklch(0.55 0.08 196 / ${0.08 + c.v / 130})` }}
                         title={`${c.v} sessions`} />
                  ))}
                </div>
              </div>
            ))}
            <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
              <span>08:00</span><span>14:00</span><span>20:00</span>
            </div>
          </div>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}

export default Analytics;
