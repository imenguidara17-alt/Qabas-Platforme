import { useState } from "react";
import { SiteLayout, PageHero, Section } from "../components/qabas/SiteLayout";
import { Card, QButton, Badge } from "../components/qabas/ui";
import { notifications } from "../lib/qabas-mock";
import { Bell, CalendarDays, Wallet, MessageCircle, Sparkles, Check } from "lucide-react";

const filters = ["Toutes", "Nouvelles", "Sessions", "Paiements", "Messages"] as const;

export function Notifs() {
  const [f, setF] = useState<typeof filters[number]>("Toutes");
  const list = notifications.filter((n) =>
    f === "Toutes" ? true :
    f === "Nouvelles" ? n.unread :
    f === "Sessions" ? n.type === "session" :
    f === "Paiements" ? n.type === "payment" :
    n.type === "message"
  );

  const iconFor = (t: string) => t === "message" ? MessageCircle : t === "payment" ? Wallet : t === "session" ? CalendarDays : Sparkles;

  return (
    <SiteLayout>
      <PageHero
        eyebrow="Notifications"
        title="Restez informé en temps réel"
        subtitle="Sessions, messages, paiements — tout au même endroit."
      />
      <Section>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div className="flex flex-wrap gap-2">
            {filters.map((x) => (
              <button
                key={x}
                onClick={() => setF(x)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold ${f === x ? "bg-primary text-white qabas-shadow" : "bg-mint text-primary-dark hover:bg-mint/70"}`}
              >
                {x}
              </button>
            ))}
          </div>
          <QButton variant="secondary" size="sm"><Check className="w-3 h-3" /> Tout marquer lu</QButton>
        </div>

        <div className="grid gap-3">
          {list.map((n) => {
            const Icon = iconFor(n.type);
            return (
              <Card key={n.id} className={`flex items-start gap-4 ${n.unread ? "ring-2 ring-mint" : ""}`}>
                <div className={`w-11 h-11 rounded-2xl grid place-items-center shrink-0 ${
                  n.type === "payment" ? "bg-mint text-primary" :
                  n.type === "message" ? "bg-beige text-primary-dark" :
                  n.type === "session" ? "bg-coral/20 text-coral" : "bg-mint text-primary"
                }`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <h3 className="font-extrabold text-primary-dark">{n.title}</h3>
                    {n.unread && <Badge tone="coral">Nouveau</Badge>}
                  </div>
                  <p className="text-sm text-foreground/70">{n.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                </div>
              </Card>
            );
          })}
          {list.length === 0 && (
            <Card className="text-center py-12">
              <Bell className="w-12 h-12 mx-auto text-muted-foreground/40 mb-3" />
              <p className="font-bold">Aucune notification pour le moment</p>
            </Card>
          )}
        </div>
      </Section>
    </SiteLayout>
  );
}
