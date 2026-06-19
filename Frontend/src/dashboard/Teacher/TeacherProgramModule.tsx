"use client";

import * as React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {  ArrowLeft,  Baby,  BookOpen,  Clock,  Plus,  MoreVertical,  Eye, Trash2,Pencil
} from "lucide-react";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { TeacherProgramClasses } from "./TeacherProgramClasses";
import { TeacherProgramSession } from "./TeacherProgramSession";
import { TeacherProgramAssignments } from "./TeacherProgramAssignments";
import { ModuleModal, type NewModuleData } from "./modals/ModuleModal";
import { ModalLesson, type NewLessonData } from "./modals/ModalLesson";
import { DeleteModal } from "./modals/DeleteModal";
import { ViewModuleModal, type ModuleItem, type LessonData, LESSON_TITLES, LESSON_TYPES } from "./modals/ViewModuleModal";

const initialModules = [
  {
    id: 1,
    title: "Arabic Alphabet Foundations",
    moduleNumber: 1,
    status: "Published",
    currentLessons: 7,
    totalLessons: 10,
    durationWeeks: 10,
    accentColor: "bg-[#4BBD97]", // Vert exact de image_1d6e36.png
    progressColor: "bg-[#4BBD97]",
  },
  {
    id: 2,
    title: "My First Arabic Words",
    moduleNumber: 2,
    status: "Published",
    currentLessons: 5,
    totalLessons: 10,
    durationWeeks: 10,
    accentColor: "bg-[#F26649]",
    progressColor: "bg-[#EFC358]",
  },
  {
    id: 3,
    title: "Sounds & Phonics",
    moduleNumber: 3,
    status: "Draft",
    currentLessons: 3,
    totalLessons: 10,
    durationWeeks: 10,
    accentColor: "bg-[#10878B]",
    progressColor: "bg-[#4A6E75]",
  },
  {
    id: 4,
    title: "Islamic Stories",
    moduleNumber: 4,
    status: "Draft",
    currentLessons: 0,
    totalLessons: 10,
    durationWeeks: 10,
    accentColor: "bg-[#EFC358]",
    progressColor: "bg-[#4A6E75]",
  }
];

const tabs = [
  { id: "modules", label: "Modules" },
  { id: "classes", label: "Classes" },
  { id: "session", label: "Session" },
  { id: "assignments", label: "Assignments" },
];
const ACCENT_CYCLE = [
  { accentColor: "bg-[#4BBD97]", progressColor: "bg-[#4BBD97]" },
  { accentColor: "bg-[#F26649]", progressColor: "bg-[#EFC358]" },
  { accentColor: "bg-[#10878B]", progressColor: "bg-[#4A6E75]" },
  { accentColor: "bg-[#EFC358]", progressColor: "bg-[#4A6E75]" },
];

export const TeacherProgramModule = () => {
  const { programId } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = React.useState("modules");
  const [openDropdownId, setOpenDropdownId] = React.useState<number | null>(null);
  const [modules, setModules] = React.useState<ModuleItem[]>(initialModules);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [editingModule, setEditingModule] = React.useState<ModuleItem | null>(null);
  const [deletingModuleId, setDeletingModuleId] = React.useState<number | null>(null);
  const [viewingModuleId, setViewingModuleId] = React.useState<number | null>(null);
  const viewingModule = viewingModuleId !== null ? modules.find(m => m.id === viewingModuleId) ?? null : null;
  const [lessonModuleId, setLessonModuleId] = React.useState<number | null>(null);
  const [lessonsByModule, setLessonsByModule] = React.useState<Record<number, LessonData[]>>(() =>
    Object.fromEntries(
      initialModules.map(m => [
        m.id,
        LESSON_TITLES.slice(0, m.totalLessons).map((title, i) => ({
          id: i + 1,
          title,
          type: LESSON_TYPES[i] as "video" | "document",
          status: (i < m.currentLessons ? "Published" : "Draft") as "Published" | "Draft",
        })),
      ])
    )
  );
  const [deletingLesson, setDeletingLesson] = React.useState<{
    moduleId: number;
    index: number;
    lesson: LessonData;
  } | null>(null);
  const [editingLesson, setEditingLesson] = React.useState<{
    moduleId: number;
    index: number;
    lesson: LessonData;
  } | null>(null);

  const programName = programId === "2" ? "Rowad Qabas" : "Baraem Qabas";
  const programCategory = programId === "2" ? "Arabic" : "Quran";
  const programAge = programId === "2" ? "Ages 6 - 9" : "Ages 3 - 5";

  React.useEffect(() => {
    const handleOutsideClick = () => setOpenDropdownId(null);
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  const handleAddLesson = (data: NewLessonData) => {
    if (lessonModuleId === null) return;
    const newLesson: LessonData = {
      id: Date.now(),
      title: data.title,
      type: data.type,
      status: data.status,
    };
    setLessonsByModule((prev) => ({
      ...prev,
      [lessonModuleId]: [...(prev[lessonModuleId] ?? []), newLesson],
    }));
    setModules((prev) =>
      prev.map((m) =>
        m.id === lessonModuleId
          ? { ...m, totalLessons: m.totalLessons + 1 }
          : m
      )
    );
  };

  const handleEditLesson = (data: NewLessonData) => {
    if (!editingLesson) return;
    const { moduleId, index } = editingLesson;
    setLessonsByModule((prev) => ({
      ...prev,
      [moduleId]: prev[moduleId].map((l, i) =>
        i === index ? { ...l, title: data.title, type: data.type, status: data.status } : l
      ),
    }));
  };

  const handleDeleteLesson = () => {
    if (!deletingLesson) return;
    const { moduleId, index } = deletingLesson;
    setLessonsByModule((prev) => ({
      ...prev,
      [moduleId]: prev[moduleId].filter((_, i) => i !== index),
    }));
    setModules((prev) =>
      prev.map((m) =>
        m.id === moduleId
          ? {
              ...m,
              totalLessons: Math.max(0, m.totalLessons - 1),
              currentLessons: index < m.currentLessons
                ? Math.max(0, m.currentLessons - 1)
                : m.currentLessons,
            }
          : m
      )
    );
  };

  const handleEditModule = (data: NewModuleData) => {
    if (!editingModule) return;
    setModules((prev) =>
      prev.map((m) =>
        m.id === editingModule.id ? { ...m, title: data.title, status: data.status } : m
      )
    );
  };

  const handleDeleteModule = () => {
    if (deletingModuleId === null) return;
    setModules((prev) =>
      prev
        .filter((m) => m.id !== deletingModuleId)
        .map((m, i) => ({ ...m, moduleNumber: i + 1 }))
    );
  };

  const handleAddModule = (data: NewModuleData) => {
    const accent = ACCENT_CYCLE[modules.length % ACCENT_CYCLE.length];
    setModules((prev) => [
      ...prev,
      {
        id: Date.now(),
        title: data.title,
        moduleNumber: prev.length + 1,
        status: data.status,
        currentLessons: 0,
        totalLessons: 10,
        durationWeeks: 10,
        ...accent,
      },
    ]);
  };

  return (
    <div className="w-full font-['Nunito'] space-y-8 animate-fade-in px-2 sm:px-4 md:px-0">
      
      {/* BOUTON RETOUR */}
      <button 
        onClick={() => navigate("/dashboard/teacher/programs")}
        className="flex items-center gap-2 text-sm font-bold text-[#4A7D88] hover:text-[#065567] transition-colors duration-200 group"
      >
        <ArrowLeft size={16} className="transition-transform duration-200 group-hover:-translate-x-1" />
        <span>Back To Programs</span>
      </button>

      {/* EN-TÊTE DU PROGRAMME */}
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-[#E6F2F4] flex items-center justify-center shrink-0">
          <div className="w-8 h-8 rounded-lg bg-[#CADFDF] flex items-center justify-center text-[#10878B] font-black">
            Q
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl sm:text-3xl font-black text-[#065567] tracking-tight">
              {programName}
            </h1>
            <Badge variant="secondary" className="bg-[#CADFDF]/70 text-[#065567] text-[11px] font-extrabold px-2.5 py-1 rounded-full border-none flex items-center gap-1">
              <Baby size={12} className="text-[#10878B]" />
              {programAge}
            </Badge>
            <Badge variant="outline" className="border-[#10878B] text-[#10878B] text-[11px] font-bold px-3 py-0.5 rounded-full bg-white">
              {programCategory}
            </Badge>
          </div>
          <p className="text-sm font-semibold text-[#4A7D88] max-w-2xl leading-relaxed">
            A playful introduction to Arabic through stories, sounds, and activities.
          </p>
        </div>
      </div>

      {/* TABS ANIMÉS */}
      <div className="border-b border-slate-100 flex gap-4 overflow-x-auto no-scrollbar pt-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative pb-3 text-[15px] font-bold tracking-wide transition-colors duration-200 px-2 shrink-0 ${
                isActive ? "text-[#10878B]" : "text-slate-400 hover:text-[#065567]"
              }`}
            >
              {tab.label}
              {isActive && (
                <motion.div
                  layoutId="activeTeacherTab"
                  className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#10878B] rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* MODULE MODAL */}
      <ModuleModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddModule}
      />

      {/* LESSON MODAL */}
      <ModalLesson
        isOpen={lessonModuleId !== null}
        onClose={() => setLessonModuleId(null)}
        onSave={handleAddLesson}
        moduleTitle={modules.find((m) => m.id === lessonModuleId)?.title}
      />

      {/* EDIT MODULE MODAL */}
      <ModuleModal
        isOpen={editingModule !== null}
        onClose={() => setEditingModule(null)}
        onSubmit={handleEditModule}
        initialData={editingModule ? { title: editingModule.title, status: editingModule.status as "Published" | "Draft" } : undefined}
      />

      {/* DELETE MODULE MODAL */}
      <DeleteModal
        open={deletingModuleId !== null}
        onClose={() => setDeletingModuleId(null)}
        label={modules.find((m) => m.id === deletingModuleId)?.title ?? ""}
        onConfirm={handleDeleteModule}
      />

      {/* VIEW MODULE MODAL */}
      <ViewModuleModal
        module={viewingModule}
        onClose={() => setViewingModuleId(null)}
        lessons={viewingModule ? (lessonsByModule[viewingModule.id] ?? []) : []}
        onEditLesson={(lesson, index) => {
          if (!viewingModule) return;
          setEditingLesson({ moduleId: viewingModule.id, index, lesson });
        }}
        onDeleteLesson={(lesson, index) => {
          if (!viewingModule) return;
          setDeletingLesson({ moduleId: viewingModule.id, index, lesson });
        }}
      />

      {/* EDIT LESSON MODAL */}
      <ModalLesson
        isOpen={editingLesson !== null}
        onClose={() => setEditingLesson(null)}
        onSave={handleEditLesson}
        moduleTitle={modules.find((m) => m.id === editingLesson?.moduleId)?.title}
        initialData={editingLesson ? {
          title: editingLesson.lesson.title,
          type: editingLesson.lesson.type,
          description: "",
          status: editingLesson.lesson.status,
        } : undefined}
        mode="edit"
      />

      {/* DELETE LESSON MODAL */}
      <DeleteModal
        open={deletingLesson !== null}
        onClose={() => setDeletingLesson(null)}
        label={deletingLesson?.lesson.title ?? ""}
        onConfirm={handleDeleteLesson}
      />

      {/* CONTENU ONGLETS */}
      {activeTab === "modules" ? (
        <div className="space-y-6">
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-extrabold text-[#065567]">Course Modules</h2>
              <p className="text-sm font-medium text-[#4A7D88]">
                Organise your content into structured learning modules
              </p>
            </div>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="rounded-full bg-[#10878b] text-white hover:bg-[#0c6b6e] font-bold text-sm px-5 h-10 flex items-center gap-1.5 shadow-none shrink-0 self-start sm:self-auto"
            >
              <Plus size={16} className="stroke-[2.5]" />
              <span>Add Module</span>
            </Button>
          </div>

          {/* GRILLE DES MODULES */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {modules.map((module) => (
              
              <div 
                key={module.id} 
                className="relative bg-white rounded-[32px] shadow-[0_12px_35px_rgba(6,85,103,0.04)] border border-slate-100/50 p-6 flex flex-col justify-between min-h-[270px] overflow-hidden"
              >
                {/* BORDURE SUR TOUTE LA HAUTEUR DU CÔTÉ GAUCHE
                    L'arrondi haut et bas s'ajuste automatiquement grâce au 'overflow-hidden' du parent.
                */}
                <div className={`absolute left-0 top-0 bottom-0 w-[14px] ${module.accentColor} z-0 pointer-events-none`} />

                {/* HEADER INTERNE (Ajout de pl-4 pour décaler le texte par rapport à la bordure gauche) */}
                <div className="w-full relative z-10 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] font-black uppercase tracking-wider text-[#10878B]">
                      Module {module.moduleNumber}
                    </span>
                    
                    <div className="flex items-center gap-1.5 relative">
                      <Badge 
                        variant="secondary" 
                        className={`text-[11px] font-extrabold px-3 py-0.5 rounded-full border-none shadow-none select-none ${
                          module.status === "Published" 
                            ? "bg-[#DBF2EA] text-[#4BBD97]" 
                            : "bg-[#D9D9D9] text-[#4A6E75]"
                        }`}
                      >
                        {module.status}
                      </Badge>

                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenDropdownId(openDropdownId === module.id ? null : module.id);
                        }}
                        className="text-slate-400 hover:text-[#065567] p-1 rounded-full transition-colors"
                      >
                        <MoreVertical size={16} />
                      </button>

                      {/* DROPDOWN MENU EDIT & DELETE */}
                      <AnimatePresence>
                        {openDropdownId === module.id && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.95, y: -5 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -5 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-8 w-36 bg-white border border-slate-100 rounded-xl shadow-xl z-30 p-1.5 space-y-1"
                          >
                            <button
                              onClick={(e) => { e.stopPropagation(); setOpenDropdownId(null); setEditingModule(module); }}
                              className="w-full flex items-center gap-2 px-3 py-2 text-xs font-black rounded-lg text-[#10878B] bg-[#10878B]/10 hover:bg-[#10878B]/20 transition-colors"
                            >
                              <Pencil size={13} strokeWidth={2.5} />
                              <span>Edit Module</span>
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); setOpenDropdownId(null); setDeletingModuleId(module.id); }}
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

                  <h4 className="text-[17px] font-black text-[#065567] tracking-tight leading-snug mb-5">
                    {module.title}
                  </h4>
                </div>

                {/* PROGRESS BAR TRACK SYSTEM (Ajustement pl-4) */}
                <div className="w-full space-y-1.5 mb-4 relative z-10 pl-4">
                  <div className="flex items-center justify-between text-[11px] font-bold text-[#4A7D88]">
                    <span>Completion</span>
                    <span className="text-[#065567]">
                      {module.currentLessons}/{module.totalLessons}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#4A6E75]/20 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${module.progressColor} transition-all duration-500`}
                      style={{ width: `${(module.currentLessons / module.totalLessons) * 100}%` }}
                    />
                  </div>
                </div>

                {/* METRICS & ACTIONS PANEL (Ajustement pl-4) */}
                <div className="w-full flex flex-col mt-auto relative z-10 pl-4">
                  
                  {/* Ligne 1 : Lessons & Weeks (au-dessus de la ligne avec gap-8) */}
                  <div className="flex items-center gap-8 text-[#065567] font-bold text-[13px] pb-3">
                    <div className="flex items-center gap-1.5">
                      <BookOpen size={15} className="text-[#6BB4C1] stroke-[2.5]" />
                      <span>{module.totalLessons} Lessons</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={15} className="text-[#6BB4C1] stroke-[2.5]" />
                      <span>{module.durationWeeks} Weeks</span>
                    </div>
                  </div>

                  {/* Ligne Grise Séparatrice */}
                  <div className="w-full h-[1px] bg-slate-100/80 mb-3" />

                  {/* Ligne 2 : Boutons d'action */}
                  <div className="flex items-center gap-2 w-full">
                    <Button
                      variant="outline"
                      onClick={() => setLessonModuleId(module.id)}
                      className="flex-1 h-9 rounded-full border-[#065567] hover:bg-[#065567]/5 text-[#0B3C49] font-black text-[12px] px-3 shadow-none flex items-center justify-center gap-1"
                    >
                      <Plus size={13} className="text-[#0B3C49] stroke-[3]" />
                      <span>Add Lesson</span>
                    </Button>
                    
                    <Button
                      onClick={() => setViewingModuleId(module.id)}
                      className="flex-1 h-9 rounded-full bg-[#CFE7E8] hover:bg-[#b9dcde] text-[#0B3C49] font-black text-[12px] px-3 shadow-none flex items-center justify-center gap-1 border-none"
                    >
                      <Eye size={13} className="text-[#0B3C49]" />
                      <span>View Module</span>
                    </Button>
                  </div>

                </div>

              </div>
            ))}

            {/* DASHED CARD — opens modal */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="border-2 border-dashed border-slate-200 rounded-[32px] hover:border-[#10878B]/50 hover:bg-[#10878B]/[0.03] transition-all duration-200 flex flex-col items-center justify-center p-6 min-h-[270px] group gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-slate-50 group-hover:bg-white flex items-center justify-center text-slate-400 group-hover:text-[#10878B] transition-colors duration-200 shadow-sm border border-slate-100">
                <Plus size={20} className="stroke-[2.5]" />
              </div>
              <span className="text-sm font-extrabold text-slate-400 group-hover:text-[#065567] transition-colors duration-200">
                Add New Module
              </span>
            </button>

          </div>

        </div>
      ) : (
        <>
          {activeTab === "classes" && <TeacherProgramClasses />}
          {activeTab === "session" && <TeacherProgramSession />}
          {activeTab === "assignments" && <TeacherProgramAssignments />}
        </>
      )}

    </div>
  );
};