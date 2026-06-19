"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ResponsiveContainer, LineChart, Line, CartesianGrid, 
  XAxis, YAxis, Tooltip, BarChart, Bar 
} from "recharts";
import {
  BookOpen, Calendar, Zap,
  Download, Filter, ChevronDown,
  AlertCircle, CheckCircle2, Brain, Award, User
} from "lucide-react";

// --- MOCK DATA FROM RECHARTS INITIAL CODE ---
const weeklyData = [
  { day: "Sat", lessons: 4, attendance: 90 },
  { day: "Sun", lessons: 2, attendance: 88 },
  { day: "Mon", lessons: 3, attendance: 93 },
  { day: "Tue", lessons: 4, attendance: 91 },
  { day: "Wed", lessons: 3, attendance: 89 },
  { day: "Thu", lessons: 2, attendance: 94 },
  { day: "Fri", lessons: 1, attendance: 92 },
];

interface StudentPerformance {
  id: string;
  name: string;
  className: string;
  progress: number;
  attendance: number;
  avgScore: number;
  status: "On Track" | "In Progress" | "Needs Attention";
}

export const TeacherAnalytics = () => {
  const [timeRange, setTimeRange] = useState("Monthly");
  const [selectedClass, setSelectedClass] = useState("All Classes");

  const studentsPerformance: StudentPerformance[] = [
    { id: "1", name: "Omar Farouk", className: "Class B", progress: 78, attendance: 94, avgScore: 88, status: "On Track" },
    { id: "2", name: "Aisha Mahmoud", className: "Class A", progress: 62, attendance: 88, avgScore: 75, status: "In Progress" },
    { id: "3", name: "Youssef Tunsi", className: "Class B", progress: 35, attendance: 70, avgScore: 58, status: "Needs Attention" },
    { id: "4", name: "Mariam Ali", className: "Class C", progress: 90, attendance: 98, avgScore: 95, status: "On Track" },
  ];

  return (
    <div className="font-['Nunito'] text-[#065567] max-w-[1600px] mx-auto space-y-8 w-full">
      
      {/* ================= PAGE HEADER & GLOBAL ACTIONS ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-2xl font-black tracking-tight text-[#065567]">Analytics</h1>
          <p className="text-sm font-bold text-slate-400 mt-1">
            Track student performance and learning progress
          </p>
        </div>
        
        <div className="flex items-center gap-3 self-start sm:self-center">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 hover:bg-slate-50 transition-all active:scale-95">
            <Download size={15} />
            <span>Export Reports</span>
          </button>
        </div>
      </div>

      {/* ================= FILTER SECTION ================= */}
      <div className="bg-white p-4 rounded-[20px] border border-slate-100 shadow-[0_2px_12px_rgba(6,85,103,0.01)] flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl text-slate-400">
            <Filter size={14} />
            <span className="text-[11px] font-black uppercase tracking-wider">Filters:</span>
          </div>
          
          <div className="relative">
            <select className="appearance-none bg-slate-50 border border-transparent hover:border-slate-200 pl-4 pr-9 py-2 rounded-xl text-xs font-bold text-[#065567] focus:outline-none cursor-pointer transition-all">
              <option>All Programs</option>
              <option>Barem Qabas</option>
              <option>Tajweed Level 2</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>

          <div className="relative">
            <select 
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="appearance-none bg-slate-50 border border-transparent hover:border-slate-200 pl-4 pr-9 py-2 rounded-xl text-xs font-bold text-[#065567] focus:outline-none cursor-pointer transition-all"
            >
              <option>All Classes</option>
              <option>Class A</option>
              <option>Class B</option>
              <option>Class C</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        <div className="bg-slate-100 p-1 rounded-xl flex items-center gap-1">
          {["Weekly", "Monthly", "Yearly"].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${
                timeRange === range 
                  ? "bg-white text-[#065567] shadow-sm" 
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* ================= KEY METRICS GRID ================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Class completion", value: "84%", icon: BookOpen, color: "bg-blue-50 text-blue-500", detail: "Target goal 90%" },
          { label: "Student engagement", value: "93%", icon: Zap, color: "text-amber-500 bg-amber-50", detail: "+2% this week" },
          { label: "Average score", value: "89", icon: Award, color: "text-emerald-500 bg-emerald-50", detail: "Out of 100 points" },
          { label: "Attendance rate", value: "92%", icon: Calendar, color: "text-orange-500 bg-orange-50", detail: "Stable trend module" },
        ].map((metric) => (
          <div key={metric.label} className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-[0_4px_20px_rgba(6,85,103,0.01)] flex items-center justify-between">
            <div className="space-y-2">
              <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider block">{metric.label}</span>
              <div className="text-2xl font-black text-[#065567]">{metric.value}</div>
              <span className="text-[10px] font-bold text-slate-400 block">{metric.detail}</span>
            </div>
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${metric.color}`}>
              <metric.icon size={22} className="stroke-[2]" />
            </div>
          </div>
        ))}
      </div>

      {/* ================= SMART INSIGHTS PANEL ================= */}
      <div className="space-y-3">
        <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 px-1">Smart AI Insights</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-orange-50/60 border border-orange-100 p-4 rounded-20 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 mt-0.5">
              <AlertCircle size={16} />
            </div>
            <div className="space-y-1.5 flex-1">
              <h5 className="text-xs font-black text-orange-800">Class B Attendance Warning</h5>
              <p className="text-[11px] font-bold text-orange-700/80 leading-relaxed">Class B live attendance dropped by 8% this week. 3 students missed back-to-back sessions.</p>
              <button className="text-[10px] font-black text-orange-800 underline block hover:text-orange-950">Review Absence Log</button>
            </div>
          </div>

          <div className="bg-blue-50/60 border border-blue-100 p-4 rounded-20 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
              <Brain size={16} />
            </div>
            <div className="space-y-1.5 flex-1">
              <h5 className="text-xs font-black text-blue-800">Pronunciation Struggles</h5>
              <p className="text-[11px] font-bold text-blue-700/80 leading-relaxed">5 students are currently flagging low milestones specifically within the Heavy Letters module.</p>
              <button className="text-[10px] font-black text-blue-800 underline block hover:text-blue-950">Open Tajweed Practice</button>
            </div>
          </div>

          <div className="bg-emerald-50/60 border border-emerald-100 p-4 rounded-20 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 size={16} />
            </div>
            <div className="space-y-1.5 flex-1">
              <h5 className="text-xs font-black text-emerald-800">Assignment Optimization</h5>
              <p className="text-[11px] font-bold text-emerald-700/80 leading-relaxed">Incredible work! Assignment completion improved by 15% overall since launching solid colors tags.</p>
              <button className="text-[10px] font-black text-emerald-800 underline block hover:text-emerald-950">View Leaderboard</button>
            </div>
          </div>
        </div>
      </div>

      {/* ================= RECHARTS REFACTORIZATION SECTION ================= */}
      <div className="grid gap-6 lg:grid-cols-2">
        
        {/* RECHARTS: Attendance Trend */}
        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_4px_20px_rgba(6,85,103,0.01)] space-y-4">
          <div>
            <h3 className="text-sm font-black text-[#065567]">Attendance Trend</h3>
            <p className="text-[11px] font-bold text-slate-400 mt-0.5">Weekly attendance logs percentage matrix</p>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#F1F5F9" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  stroke="#94A3B8" 
                  fontSize={11} 
                  fontWeight={700}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#94A3B8" 
                  fontSize={11} 
                  fontWeight={700}
                  tickLine={false}
                  axisLine={false}
                  domain={[80, 100]}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#065567", 
                    borderRadius: "12px", 
                    border: "none",
                    color: "#fff",
                    fontFamily: "Nunito",
                    fontSize: "11px",
                    fontWeight: "bold"
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="attendance" 
                  stroke="#10878B" 
                  strokeWidth={3} 
                  dot={{ r: 5, fill: "#10878B", strokeWidth: 0 }} 
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* RECHARTS: Lessons Completed */}
        <div className="rounded-[24px] border border-slate-100 bg-white p-6 shadow-[0_4px_20px_rgba(6,85,103,0.01)] space-y-4">
          <div>
            <h3 className="text-sm font-black text-[#065567]">Lessons Completed</h3>
            <p className="text-[11px] font-bold text-slate-400 mt-0.5">Quantity of tracked interactive core lectures</p>
          </div>
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid stroke="#F1F5F9" vertical={false} />
                <XAxis 
                  dataKey="day" 
                  stroke="#94A3B8" 
                  fontSize={11} 
                  fontWeight={700}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#94A3B8" 
                  fontSize={11} 
                  fontWeight={700}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "#065567", 
                    borderRadius: "12px", 
                    border: "none",
                    color: "#fff",
                    fontFamily: "Nunito",
                    fontSize: "11px",
                    fontWeight: "bold"
                  }}
                />
                <Bar dataKey="lessons" fill="#EFC358" radius={[6, 6, 0, 0]} maxBarSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* ================= SECTION: ADDITIONAL METRICS MATRIX ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-24 border border-slate-100 shadow-[0_2px_12px_rgba(6,85,103,0.005)] space-y-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Module Completion Rate</h4>
          <div className="space-y-4">
            {[
              { name: "Arabic Alphabet Basics", percentage: 80, color: "bg-emerald-500", bg: "bg-emerald-50" },
              { name: "Tajweed Foundations", percentage: 55, color: "bg-amber-500", bg: "bg-amber-50" },
            ].map((mod, mIdx) => (
              <div key={mIdx} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-black text-[#065567]">{mod.name}</span>
                  <span className="font-black text-slate-400">{mod.percentage}%</span>
                </div>
                <div className={`w-full h-2.5 ${mod.bg} rounded-full overflow-hidden`}>
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${mod.percentage}%` }}
                    className={`h-full rounded-full ${mod.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-24 border border-slate-100 shadow-[0_2px_12px_rgba(6,85,103,0.005)] space-y-4">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Most Difficult Lessons Identified</h4>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3.5 bg-orange-50/50 border border-orange-100/50 rounded-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <span className="text-xs font-black text-orange-950">Tajweed Heavy Letters Rules</span>
              </div>
              <span className="text-xs font-black text-orange-700">54% Avg Score</span>
            </div>
            <div className="flex justify-between items-center p-3.5 bg-amber-50/50 border border-amber-100/50 rounded-xl">
              <div className="flex items-center gap-2.5">
                <div className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-xs font-black text-amber-950">Surah Al-Fajr Connection Flows</span>
              </div>
              <span className="text-xs font-black text-amber-700">63% Avg Score</span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= STUDENTS PERFORMANCE TABLE ================= */}
      <div className="space-y-4 w-full">
        <div className="flex items-center justify-between px-1">
          <h4 className="text-xs font-black uppercase tracking-wider text-slate-400">Students Performance Matrix</h4>
          <span className="text-[10px] font-black text-slate-400">Showing {studentsPerformance.length} Total Rows</span>
        </div>

        <div className="w-full space-y-4">
          <div className="grid grid-cols-[1.5fr_1fr_1.2fr_1.2fr_1fr_1fr] gap-6 px-8 select-none mb-1">
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Student Name</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Assigned Class</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Module Progress</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Attendance Rate</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase">Avg Score</span>
            <span className="text-[10px] tracking-wider font-black text-slate-400 uppercase text-right pr-4">Status</span>
          </div>

          <div className="space-y-3">
            {studentsPerformance.map((row) => {
              const statusColors = {
                "On Track": "bg-emerald-50 text-emerald-600",
                "In Progress": "bg-amber-50 text-amber-600",
                "Needs Attention": "bg-orange-50 text-orange-600"
              }[row.status];

              return (
                <div
                  key={row.id}
                  className="grid grid-cols-[1.5fr_1fr_1.2fr_1.2fr_1fr_1fr] gap-6 items-center px-8 min-h-[88px] py-3 rounded-[24px] border border-slate-100/80 bg-white transition-all duration-200 hover:border-[#4D5630]/30 hover:shadow-[0_6px_20px_rgba(6,85,103,0.012)] text-[#065567]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0 overflow-hidden border border-slate-200/50">
                      <User size={20} className="text-[#4A7D88]" />
                    </div>
                    <span className="text-sm font-black tracking-tight text-[#065567]">
                      {row.name}
                    </span>
                  </div>

                  <div className="text-xs font-black text-[#065567]">
                    {row.className}
                  </div>

                  <div className="flex flex-col pr-6">
                    <div className="text-[10px] font-black mb-1.5 text-slate-400">{row.progress}% Complete</div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: `${row.progress}%` }} />
                    </div>
                  </div>

                  <div className="text-xs font-black text-[#065567]">
                    {row.attendance}% Attendance
                  </div>

                  <div className="text-xs font-black text-[#065567]">
                    {row.avgScore} / 100
                  </div>

                  <div className="flex justify-end pr-2">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black tracking-wide ${statusColors}`}>
                      {row.status}
                    </span>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>

    </div>
  );
};
