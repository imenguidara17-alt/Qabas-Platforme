import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { Button } from "../../components/ui-admin/button";
import { Plus, BookOpen, Users, Clock, MoreVertical, Eye, Archive, Pencil } from "lucide-react";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

function Pill({ tone, children }: { tone: "green" | "teal" | "yellow" | "red"; children: ReactNode }) {
  const toneClasses = {
    green: "bg-green/10 text-green",
    teal: "bg-teal/10 text-teal",
    yellow: "bg-yellow/10 text-yellow",
    red: "bg-red/10 text-red",
  } as const;

  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.02em] ${toneClasses[tone]}`}>
      {children}
    </span>
  );
}


const programs = [
  { name: "Baraem Qabas", age: "3-5 ans", cat: "Quran", tone: "green" as const, students: 1240, classes: 18, progress: 72, status: "Publié", lessons: 42 },
  { name: "Rowad Qabas", age: "6-9 ans", cat: "Arabe", tone: "teal" as const, students: 980, classes: 14, progress: 58, status: "Publié", lessons: 56 },
  { name: "Hufazz Qabas", age: "10-14 ans", cat: "Hifz", tone: "yellow" as const, students: 520, classes: 9, progress: 41, status: "Brouillon", lessons: 78 },
  { name: "Tajweed Pro", age: "12+", cat: "Tajweed", tone: "red" as const, students: 320, classes: 6, progress: 88, status: "Publié", lessons: 34 },
  { name: "Sourate Stories", age: "5-8 ans", cat: "Quran", tone: "green" as const, students: 760, classes: 11, progress: 65, status: "Publié", lessons: 28 },
  { name: "Adhkar Quotidien", age: "Tous", cat: "Pratique", tone: "teal" as const, students: 1840, classes: 24, progress: 92, status: "Publié", lessons: 21 },
];

function Programs() {
  return (
    <DashboardLayout title="Programmes">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">Gérez les programmes éducatifs publiés sur la plateforme.</p>
        <Button className="rounded-full bg-teal text-white hover:bg-teal/90"><Plus className="mr-1.5 h-4 w-4" /> Créer un programme</Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {programs.map((p, i) => (
          <motion.div key={p.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <SectionCard className="!p-0 overflow-hidden">
              <div className={`relative h-32 bg-gradient-to-br from-${p.tone}/30 to-${p.tone}/10`}>
                <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                  <Pill tone={p.tone}>{p.cat}</Pill>
                  <button className="grid h-8 w-8 place-items-center rounded-full bg-white/80 backdrop-blur hover:bg-white"><MoreVertical className="h-4 w-4" /></button>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <div>
                    <h3 className="text-lg font-bold leading-tight">{p.name}</h3>
                    <div className="text-xs text-muted-foreground">{p.age}</div>
                  </div>
                  <Pill tone={p.status === "Publié" ? "green" : "yellow"}>{p.status}</Pill>
                </div>
              </div>

              <div className="p-5">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-muted/50 py-2.5">
                    <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground"><BookOpen className="h-3 w-3" /> Leçons</div>
                    <div className="text-sm font-bold">{p.lessons}</div>
                  </div>
                  <div className="rounded-xl bg-muted/50 py-2.5">
                    <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground"><Users className="h-3 w-3" /> Élèves</div>
                    <div className="text-sm font-bold">{p.students}</div>
                  </div>
                  <div className="rounded-xl bg-muted/50 py-2.5">
                    <div className="flex items-center justify-center gap-1 text-[11px] text-muted-foreground"><Clock className="h-3 w-3" /> Classes</div>
                    <div className="text-sm font-bold">{p.classes}</div>
                  </div>
                </div>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Progression moyenne</span>
                    <span className="font-bold">{p.progress}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full bg-${p.tone}`} style={{ width: `${p.progress}%` }} />
                  </div>
                </div>

                <div className="mt-5 flex gap-2">
                  <Button size="sm" variant="outline" className="flex-1 rounded-full"><Eye className="mr-1.5 h-3.5 w-3.5" /> Voir</Button>
                  <Button size="sm" variant="outline" className="flex-1 rounded-full"><Pencil className="mr-1.5 h-3.5 w-3.5" /> Modifier</Button>
                  <Button size="sm" variant="outline" className="rounded-full"><Archive className="h-3.5 w-3.5" /></Button>
                </div>
              </div>
            </SectionCard>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Programs;
