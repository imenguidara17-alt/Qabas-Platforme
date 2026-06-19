"use client";

import * as React from "react";
import { useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  MoreVertical,
  Eye,
  Trash2,
  Pencil,
  CalendarDays,
  BookOpen,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { CreateClassModal, type CreateClassData, STUDENTS } from "./modals/CreateClassModal";
import { ViewClassModal, type ClassStudentData } from "./modals/ViewClassModal";
import { AssignLessonModal, type AssignLessonData } from "./modals/AssignLessonModal";

interface ClassData {
  id: number;
  groupName: string;
  ageGroup: string;
  progress: number;
  nextSession: string;
  accentColor: string;
  progressColor: string;
  sessionBg: string;
  sessionTextColor: string;
  students: ClassStudentData[];
}

// ── Seed students for initial classes ────────────────────────────────────────
const makeStudents = (ids: number[], progresses: number[]): ClassStudentData[] =>
  ids.map((id, i) => {
    const s = STUDENTS.find((s) => s.id === id)!;
    return { ...s, progress: progresses[i] ?? 0 };
  });

const initialClasses: ClassData[] = [
  {
    id: 1,
    groupName: "GROUP A",
    ageGroup: "Ages 3 - 5",
    progress: 72,
    nextSession: "Thu, May 7 · 4:00 PM",
    accentColor: "bg-[#4BBD97]",
    progressColor: "bg-[#4BBD97]",
    sessionBg: "bg-[#EBF8F4]",
    sessionTextColor: "text-[#4BBD97]",
    students: makeStudents([1, 2, 3, 4], [85, 78, 65, 60]),
  },
  {
    id: 2,
    groupName: "GROUP B",
    ageGroup: "Ages 3 - 5",
    progress: 50,
    nextSession: "Thu, May 7 · 4:00 PM",
    accentColor: "bg-[#EFC358]",
    progressColor: "bg-[#EFC358]",
    sessionBg: "bg-[#FDF8EC]",
    sessionTextColor: "text-[#EFC358]",
    students: makeStudents([5, 6, 7, 2], [65, 50, 40, 45]),
  },
  {
    id: 3,
    groupName: "GROUP C",
    ageGroup: "Ages 6 - 9",
    progress: 30,
    nextSession: "Thu, May 7 · 4:00 PM",
    accentColor: "bg-[#F26649]",
    progressColor: "bg-[#F26649]",
    sessionBg: "bg-[#FDF3F0]",
    sessionTextColor: "text-[#F26649]",
    students: makeStudents([1, 3, 5, 7], [40, 30, 25, 25]),
  },
];

const ACCENT_CYCLE = [
  { accentColor: "bg-[#4BBD97]", progressColor: "bg-[#4BBD97]", sessionBg: "bg-[#EBF8F4]", sessionTextColor: "text-[#4BBD97]" },
  { accentColor: "bg-[#EFC358]", progressColor: "bg-[#EFC358]", sessionBg: "bg-[#FDF8EC]", sessionTextColor: "text-[#EFC358]" },
  { accentColor: "bg-[#F26649]", progressColor: "bg-[#F26649]", sessionBg: "bg-[#FDF3F0]", sessionTextColor: "text-[#F26649]" },
  { accentColor: "bg-[#10878B]", progressColor: "bg-[#10878B]", sessionBg: "bg-[#E6F2F4]", sessionTextColor: "text-[#10878B]" },
];

export const TeacherProgramClasses = () => {
  const { programId: _programId } = useParams();
  const [classes, setClasses] = React.useState<ClassData[]>(initialClasses);
  const [openDropdownId, setOpenDropdownId] = React.useState<number | null>(null);

  // ── Modal state ─────────────────────────────────────────────────────────────
  const [isCreateModalOpen, setIsCreateModalOpen] = React.useState(false);
  const [viewingClassId, setViewingClassId] = React.useState<number | null>(null);
  const [editingClassId, setEditingClassId] = React.useState<number | null>(null);
  const [assignLessonClassId, setAssignLessonClassId] = React.useState<number | null>(null);

  const viewingClass = viewingClassId !== null
    ? classes.find((c) => c.id === viewingClassId) ?? null
    : null;

  const editingClass = editingClassId !== null
    ? classes.find((c) => c.id === editingClassId) ?? null
    : null;

  React.useEffect(() => {
    const handleOutsideClick = () => setOpenDropdownId(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  // ── Handlers ────────────────────────────────────────────────────────────────
  const handleCreateClass = (data: CreateClassData) => {
    const accent = ACCENT_CYCLE[classes.length % ACCENT_CYCLE.length];
    const groupLetter = String.fromCharCode(65 + classes.length);
    const students: ClassStudentData[] = data.selectedStudentIds
      .map((id) => STUDENTS.find((s) => s.id === id))
      .filter((s): s is (typeof STUDENTS)[0] => s !== undefined)
      .map((s) => ({ ...s, progress: 0 }));

    setClasses((prev) => [
      ...prev,
      {
        id: Date.now(),
        groupName: data.groupName.toUpperCase().startsWith("GROUP")
          ? data.groupName.toUpperCase()
          : `GROUP ${groupLetter}`,
        ageGroup: data.ageGroup,
        progress: 0,
        nextSession: "TBD",
        students,
        ...accent,
      },
    ]);
  };

  const handleEditClass = (data: CreateClassData) => {
    if (editingClassId === null) return;
    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== editingClassId) return c;
        const students: ClassStudentData[] = data.selectedStudentIds
          .map((id) => STUDENTS.find((s) => s.id === id))
          .filter((s): s is (typeof STUDENTS)[0] => s !== undefined)
          .map((s) => {
            const existing = c.students.find((es) => es.id === s.id);
            return { ...s, progress: existing?.progress ?? 0 };
          });
        return {
          ...c,
          groupName: data.groupName.toUpperCase(),
          ageGroup: data.ageGroup,
          students,
        };
      })
    );
  };

  const handleDeleteClass = (id: number) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    setOpenDropdownId(null);
  };

  const handleAssignLesson = (_data: AssignLessonData) => {
    // Ready to send to backend; data contains moduleId, lesson, className, dueDate
  };

  const openEdit = (id: number) => {
    setOpenDropdownId(null);
    setViewingClassId(null);
    setEditingClassId(id);
  };

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <div className="space-y-6 font-['Nunito']">

      {/* CREATE CLASS MODAL */}
      <CreateClassModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSave={handleCreateClass}
      />

      {/* EDIT CLASS MODAL */}
      <CreateClassModal
        isOpen={editingClassId !== null}
        onClose={() => setEditingClassId(null)}
        onSave={handleEditClass}
        mode="edit"
        initialData={editingClass
          ? {
              groupName: editingClass.groupName,
              ageGroup: editingClass.ageGroup,
              selectedStudentIds: editingClass.students.map((s) => s.id),
            }
          : undefined
        }
      />

      {/* VIEW CLASS MODAL */}
      <ViewClassModal
        cls={viewingClass}
        onClose={() => setViewingClassId(null)}
        onEdit={() => viewingClass && openEdit(viewingClass.id)}
      />

      {/* ASSIGN LESSON MODAL */}
      <AssignLessonModal
        isOpen={assignLessonClassId !== null}
        onClose={() => setAssignLessonClassId(null)}
        onAssign={handleAssignLesson}
        classes={classes.map((c) => ({ id: c.id, groupName: c.groupName }))}
        defaultClassName={
          assignLessonClassId !== null
            ? (classes.find((c) => c.id === assignLessonClassId)?.groupName ?? "")
            : ""
        }
      />

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-[17px] font-black text-[#065567]">Your Classes</h2>
          <p className="text-sm font-semibold text-[#4A7D88]">
            Manage student groups and track their progress
          </p>
        </div>
        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="rounded-full bg-[#10878b] text-white hover:bg-[#0c6b6e] font-bold text-sm px-5 h-10 flex items-center gap-1.5 shadow-none shrink-0 self-start sm:self-auto"
        >
          <Plus size={16} className="stroke-[2.5]" />
          <span>Create Class</span>
        </Button>
      </div>

      {/* CARDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {classes.map((cls) => (
          <div
            key={cls.id}
            className="relative bg-white rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.04)] border border-slate-100/50 p-6 flex flex-col justify-between min-h-[270px] overflow-hidden"
          >
            {/* Accent stripe */}
            <div className={`absolute left-0 top-0 bottom-0 w-[14px] ${cls.accentColor} z-0 pointer-events-none`} />

            <div className="w-full relative z-10 pl-4 space-y-4">

              {/* Title & dropdown */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-[15px] font-black text-[#065567] tracking-tight">{cls.groupName}</h3>
                  <p className="text-[12px] font-bold text-[#4A7D88]">{cls.students.length} Students</p>
                </div>

                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenDropdownId(openDropdownId === cls.id ? null : cls.id);
                    }}
                    className="text-slate-400 hover:text-[#065567] p-1 rounded-full transition-colors"
                  >
                    <MoreVertical size={16} />
                  </button>

                  <AnimatePresence>
                    {openDropdownId === cls.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: -5 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: -5 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-7 w-36 bg-white border border-slate-100 rounded-xl shadow-xl z-30 p-1.5 space-y-1"
                      >
                        <button
                          onClick={(e) => { e.stopPropagation(); openEdit(cls.id); }}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-black rounded-lg text-[#10878B] bg-[#10878B]/10 hover:bg-[#10878B]/20 transition-colors"
                        >
                          <Pencil size={13} strokeWidth={2.5} />
                          <span>Edit Class</span>
                        </button>
                        <button
                          onClick={() => handleDeleteClass(cls.id)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-xs font-black rounded-lg text-[#F26649] bg-[#F26649]/10 hover:bg-[#F26649]/20 transition-colors"
                        >
                          <Trash2 size={13} strokeWidth={2.5} />
                          <span>Delete</span>
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Progress bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-bold text-[#4A7D88]">
                  <span>Course Progress</span>
                  <span className="text-[#065567] font-extrabold">{cls.progress}%</span>
                </div>
                <div className="w-full h-2 bg-[#4A6E75]/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${cls.progressColor} transition-all duration-500`}
                    style={{ width: `${cls.progress}%` }}
                  />
                </div>
              </div>

              {/* Next session */}
              <div className={`w-full rounded-xl p-2.5 flex items-center gap-2 ${cls.sessionBg}`}>
                <div className={`shrink-0 ${cls.sessionTextColor}`}>
                  <CalendarDays size={15} className="stroke-[2.5]" />
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-[9px] font-black uppercase tracking-wider text-slate-400">Next Session</span>
                  <span className={`text-[11px] font-extrabold ${cls.sessionTextColor}`}>
                    {cls.nextSession}
                  </span>
                </div>
              </div>

            </div>

            {/* Action buttons */}
            <div className="w-full relative z-10 pl-4 mt-5">
              <div className="w-full h-[1px] bg-slate-100/80 mb-4" />
              <div className="flex items-center gap-2 w-full">
                <Button
                  variant="outline"
                  onClick={(e) => { e.stopPropagation(); setAssignLessonClassId(cls.id); }}
                  className="flex-1 h-9 rounded-full border-[#065567] hover:bg-[#065567]/5 text-[#065567] font-black text-[12px] px-3 shadow-none flex items-center justify-center gap-1"
                >
                  <BookOpen size={13} className="text-[#065567]" />
                  <span>Assign Lesson</span>
                </Button>
                <Button
                  onClick={() => setViewingClassId(cls.id)}
                  className="flex-1 h-9 rounded-full bg-[#CFE7E8] hover:bg-[#b9dcde] text-[#0B3C49] font-black text-[12px] px-3 shadow-none flex items-center justify-center gap-1 border-none"
                >
                  <Eye size={13} className="text-[#0B3C49]" />
                  <span>View Class</span>
                </Button>
              </div>
            </div>

          </div>
        ))}

        {/* Add new class dashed card */}
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="border-2 border-dashed border-slate-200/80 rounded-[32px] bg-[#F8FAFA]/40 hover:border-[#10878B]/40 hover:bg-[#10878B]/[0.03] transition-all duration-200 flex flex-col items-center justify-center p-6 min-h-[270px] group gap-2.5"
        >
          <div className="w-9 h-9 rounded-full bg-slate-200/60 group-hover:bg-white flex items-center justify-center text-slate-500 group-hover:text-[#10878B] transition-colors duration-200 shadow-sm border border-transparent group-hover:border-slate-100">
            <Plus size={18} className="stroke-[2.5]" />
          </div>
          <span className="text-[14px] font-black text-slate-500 group-hover:text-[#065567] transition-colors duration-200">
            Add New Class
          </span>
        </button>

      </div>
    </div>
  );
};
