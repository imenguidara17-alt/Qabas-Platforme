import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { Switch } from "../../components/ui-admin/switch";
import { Button } from "../../components/ui-admin/button";
import { Input } from "../../components/ui-admin/input";
import { Label } from "../../components/ui-admin/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui-admin/select";


function SettingsPage() {
  return (
    <DashboardLayout title="Paramètres">
      <div className="grid gap-5 xl:grid-cols-2">
        <SectionCard title="Plateforme">
          <div className="grid gap-4">
            <div className="grid gap-1.5"><Label>Nom de la plateforme</Label><Input defaultValue="Qabas Academy" /></div>
            <div className="grid gap-1.5"><Label>Email de contact</Label><Input defaultValue="contact@qabas.io" /></div>
            <div className="grid gap-1.5"><Label>Langue par défaut</Label>
              <Select defaultValue="fr">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="fr">Français</SelectItem>
                  <SelectItem value="ar">العربية</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-1.5"><Label>Devise</Label>
              <Select defaultValue="eur">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="eur">EUR — €</SelectItem>
                  <SelectItem value="usd">USD — $</SelectItem>
                  <SelectItem value="mad">MAD — DH</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Notifications">
          {[
            { l: "Nouveaux utilisateurs", d: "Recevoir une alerte par email", v: true },
            { l: "Contenus en attente", d: "Notification toutes les heures", v: true },
            { l: "Échecs de paiement", d: "Notification immédiate", v: true },
            { l: "Rapports hebdomadaires", d: "Chaque lundi à 09:00", v: false },
            { l: "Alertes de sécurité", d: "Tentatives suspectes & 2FA", v: true },
          ].map(it => (
            <div key={it.l} className="flex items-center justify-between border-b border-border/70 py-3 last:border-0">
              <div>
                <div className="text-sm font-semibold">{it.l}</div>
                <div className="text-xs text-muted-foreground">{it.d}</div>
              </div>
              <Switch defaultChecked={it.v} />
            </div>
          ))}
        </SectionCard>

        <SectionCard title="Sécurité">
          {[
            { l: "Authentification à deux facteurs", d: "Obligatoire pour tous les admins", v: true },
            { l: "Verrouillage automatique", d: "Après 15 min d'inactivité", v: true },
            { l: "Connexion SSO", d: "Google Workspace activé", v: false },
            { l: "Logs d'audit", d: "Conservés pendant 12 mois", v: true },
          ].map(it => (
            <div key={it.l} className="flex items-center justify-between border-b border-border/70 py-3 last:border-0">
              <div>
                <div className="text-sm font-semibold">{it.l}</div>
                <div className="text-xs text-muted-foreground">{it.d}</div>
              </div>
              <Switch defaultChecked={it.v} />
            </div>
          ))}
        </SectionCard>

        <SectionCard title="Apparence & Système">
          {[
            { l: "Mode sombre", d: "Activer pour l'interface admin", v: false },
            { l: "Animations réduites", d: "Pour utilisateurs sensibles", v: false },
            { l: "Mode maintenance", d: "Désactive l'accès public", v: false },
            { l: "Bannière de mise à jour", d: "Affichée sur toutes les pages", v: true },
          ].map(it => (
            <div key={it.l} className="flex items-center justify-between border-b border-border/70 py-3 last:border-0">
              <div>
                <div className="text-sm font-semibold">{it.l}</div>
                <div className="text-xs text-muted-foreground">{it.d}</div>
              </div>
              <Switch defaultChecked={it.v} />
            </div>
          ))}
        </SectionCard>
      </div>

      <div className="mt-6 flex justify-end gap-2">
        <Button variant="outline" className="rounded-full">Annuler</Button>
        <Button className="rounded-full bg-teal text-white hover:bg-teal/90">Enregistrer</Button>
      </div>
    </DashboardLayout>
  );
}

export default SettingsPage;
