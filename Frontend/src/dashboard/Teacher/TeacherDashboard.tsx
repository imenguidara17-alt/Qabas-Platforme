"use client";

import { Users, FileText, BookOpen, TrendingUp, Plus, Clock, FileCheck, ClipboardList, AlertCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line, Tooltip } from "recharts";

const weekly = [
  { day: "Sat", Submissions: 95, Completions: 50 },
  { day: "Sun", Submissions: 70, Completions: 25 },
  { day: "Mon", Submissions: 65, Completions: 55 },
  { day: "Tue", Submissions: 95, Completions: 70 },
  { day: "Wed", Submissions: 30, Completions: 50 },
  { day: "Thu", Submissions: 75, Completions: 50 },
  { day: "Fri", Submissions: 80, Completions: 65 },
];

const perf = [
  { c: "Class A", v: 15 },
  { c: "Class B", v: 62 },
  { c: "Class C", v: 42 },
  { c: "Class D", v: 92 },
  { c: "Class E", v: 55 },
  { c: "Class F", v: 75 },
];

const stats = [
  { label: "Total Students", value: "342", icon: Users, bg: "bg-[#E6F4F5]", color: "text-[#10878B]" },
  { label: "Pending Grades", value: "45", icon: FileText, bg: "bg-[#FEF6E6]", color: "text-[#EFC358]" },
  { label: "Total Classes", value: "16", icon: BookOpen, bg: "bg-[#E6F4F5]", color: "text-[#10878B]" },
  { label: "Avg. Attendance", value: "92%", icon: TrendingUp, bg: "bg-[#FEF6E6]", color: "text-[#EFC358]" },
];

const actions = ["Add Lesson", "Create Assignment", "Create Quizz", "Schedule Session"];
const schedule = [1, 2, 3].map(i => ({ id: i, title: "Baraem Qabas", sub: "Class B - Surah El Fajr Review" }));

const alerts = [
  { icon: Clock, color: "bg-[#FCECE9] text-[#F07C65]", title: "3 students have not logged in for the last 5 days", sub: "Class A • Last activity: 5 days ago", action: "View Student", btnStyle: "bg-[#E6F4F5] text-[#10878B]" },
  { icon: FileCheck, color: "bg-[#E6F4F5] text-[#10878B]", title: "5 assignments are waiting for your review", sub: "Class B", action: "Review", btnStyle: "bg-[#FCECE9] text-[#F07C65]" },
  { icon: ClipboardList, color: "bg-[#FEF6E6] text-[#EFC358]", title: 'Assignment "Alphabet Lesson 2" is due tomorrow', sub: "Class B • 8 students assigned", action: "View", btnStyle: "bg-[#FEF6E6] text-[#EFC358]" },
  { icon: AlertCircle, color: "bg-[#FCECE9] text-[#F07C65]", title: '2 students are struggling with "Tajweed Basics"', sub: "Score below 50%", action: "View Student", btnStyle: "bg-[#FCECE9] text-[#F07C65]" },
];

export const TeacherOverview = () => {
  return (
    <div className="space-y-8 pb-12">
      
      {/* 4 CARTES D'ANALYSE (COMPACTES COMME SUR LA MAQUETTE) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-2xl p-6 shadow-[0_8px_24px_rgba(6,85,103,0.02)] border border-slate-50 flex items-center gap-5 transition-transform duration-200 hover:-translate-y-0.5">
            <div className={`h-14 w-14 rounded-full flex items-center justify-center shrink-0 ${s.bg} ${s.color}`}>
              <s.icon className="h-6 w-6" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-xs text-slate-400 font-bold tracking-wide">{s.label}</div>
              <div className="font-black text-2xl text-[#065567] mt-1">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      {/* DOUBLE SECTION GRAPHICS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Weekly Activity (Histogramme) */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(6,85,103,0.02)] border border-slate-50">
          <h3 className="font-black text-lg text-[#065567] mb-6">Weekly Activity</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weekly} margin={{ bottom: 5 }} barGap={6}>
                <CartesianGrid vertical={false} stroke="#F1F5F9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12, fontWeight: 700 }} />
                <Tooltip cursor={{ fill: '#F8FAFC' }} />
                {/* Couleurs ajustées sur Overview.jpg */}
                <Bar dataKey="Completions" fill="#10878B" radius={[3, 3, 0, 0]} barSize={8} name="Completions" />
                <Bar dataKey="Submissions" fill="#EFC358" radius={[3, 3, 0, 0]} barSize={8} name="Submissions" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Class Performance (Courbe continue) */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(6,85,103,0.02)] border border-slate-50">
          <h3 className="font-black text-lg text-[#065567] mb-6">Average Class Performance</h3>
          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={perf} margin={{ left: -10, right: 10 }}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="c" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 700 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 11, fontWeight: 700 }} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="v" 
                  stroke="#065567" 
                  strokeWidth={3} 
                  dot={{ r: 5, fill: "#fff", stroke: "#065567", strokeWidth: 3 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* QUICK ACTIONS & TODAY'S SCHEDULE */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Actions Rapides */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(6,85,103,0.02)] border border-slate-50">
          <h3 className="font-black text-lg text-[#065567] mb-5">Quick Actions</h3>
          <div className="flex flex-col gap-3.5">
            {actions.map((a) => (
              <button 
                key={a} 
                className="flex items-center gap-3 border border-[#E2E8F0] rounded-xl px-4 py-3.5 text-[#065567] text-[15px] font-extrabold hover:bg-slate-50 hover:border-[#10878B]/40 transition-all text-left"
              >
                <Plus className="h-4 w-4 text-[#10878B] stroke-[3]" /> {a}
              </button>
            ))}
          </div>
        </div>

        {/* Emploi du temps du jour */}
        <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(6,85,103,0.02)] border border-slate-50">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-black text-lg text-[#065567]">Today's Schedule</h3>
            <button className="text-xs font-black text-[#10878B] hover:underline">View Calendar &rarr;</button>
          </div>
          
          <div className="flex flex-col gap-4">
            {schedule.map((s) => (
              <div key={s.id} className="flex items-center gap-4 border-l-[3px] border-[#10878B] pl-4 py-1">
                <div className="h-12 w-12 rounded-xl bg-[#E6F4F5] flex flex-col items-center justify-center text-[#10878B] shrink-0">
                  <div className="font-black text-base leading-none">10</div>
                  <div className="text-[9px] font-black tracking-wider uppercase mt-0.5">AM</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-black text-[#065567] text-[15px] truncate">{s.title}</div>
                  <div className="text-xs font-bold text-slate-400 mt-0.5 truncate">{s.sub}</div>
                </div>
                <button className="text-xs font-black text-[#10878B] hover:text-[#065567] tracking-wider px-3 py-1.5 rounded-lg hover:bg-slate-50">
                  JOIN
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* COMPOSANT ALERTES & NOTIFICATIONS (STYLE MAQUETTE OVALE) */}
      <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(6,85,103,0.02)] border border-slate-50">
        <h3 className="font-black text-lg text-[#065567] mb-5">Alerts & Notifications</h3>
        <div className="divide-y divide-slate-100">
          {alerts.map((a, i) => (
            <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 py-4 first:pt-0 last:pb-0">
              {/* Icône enveloppée */}
              <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${a.color}`}>
                <a.icon className="h-5 w-5" strokeWidth={2.5} />
              </div>
              
              {/* Corps */}
              <div className="flex-1 min-w-0">
                <div className="text-[#065567] font-bold text-sm tracking-wide">{a.title}</div>
                <div className="text-xs text-slate-400 font-medium mt-0.5">{a.sub}</div>
              </div>
              
              {/* Bouton d'action Ovale Pilule */}
              <button className={`text-xs font-extrabold rounded-full px-[18px] py-1.5 self-start sm:self-center tracking-wide transition-opacity hover:opacity-90 ${a.btnStyle}`}>
                {a.action}
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};