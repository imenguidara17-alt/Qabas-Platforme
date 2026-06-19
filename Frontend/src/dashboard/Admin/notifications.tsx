import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill } from "../../components/ui-kit/SectionCard";
import { Bell, CheckCircle2, AlertCircle, Info, MessageSquare } from "lucide-react";


const notifs = [
  { icon: AlertCircle, tone: "red" as const, t: "3 tentatives de connexion suspectes", d: "Les IP ont été bloquées automatiquement.", time: "il y a 4 min", unread: true },
  { icon: CheckCircle2, tone: "green" as const, t: "Sauvegarde quotidienne réussie", d: "4.2 Go sauvegardés sur le stockage froid.", time: "il y a 1 h", unread: true },
  { icon: MessageSquare, tone: "teal" as const, t: "Nouveau message de Aïcha M.", d: "Question sur la validation d'un module Tajweed.", time: "il y a 2 h", unread: false },
  { icon: Info, tone: "yellow" as const, t: "Mise à jour planifiée", d: "Maintenance prévue dimanche entre 02:00 et 04:00.", time: "hier", unread: false },
  { icon: CheckCircle2, tone: "green" as const, t: "Renouvellements traités", d: "142 abonnements renouvelés avec succès.", time: "hier", unread: false },
];

function Notifs() {
  return (
    <DashboardLayout title="Notifications">
      <SectionCard>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bell className="h-5 w-5 text-teal" />
            <h3 className="text-lg font-bold">Centre de notifications</h3>
            <Pill tone="red">2 non lus</Pill>
          </div>
          <button className="text-xs font-semibold text-teal">Tout marquer comme lu</button>
        </div>
        <ul className="space-y-2.5">
          {notifs.map((n, i) => (
            <li key={i} className={`flex items-start gap-3 rounded-2xl border p-4 transition hover:bg-muted/30 ${n.unread ? "border-teal/30 bg-teal/5" : "border-border/70 bg-card"}`}>
              <div className={`grid h-10 w-10 place-items-center rounded-xl bg-${n.tone}/15 text-${n.tone}`}>
                <n.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2"><h4 className="text-sm font-bold">{n.t}</h4>{n.unread && <span className="h-2 w-2 rounded-full bg-teal" />}</div>
                <p className="mt-0.5 text-xs text-muted-foreground">{n.d}</p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">{n.time}</span>
            </li>
          ))}
        </ul>
      </SectionCard>
    </DashboardLayout>
  );
}

export default Notifs;
