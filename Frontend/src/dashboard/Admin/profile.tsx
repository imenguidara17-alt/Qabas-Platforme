import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill } from "../../components/ui-kit/SectionCard";
import { Button } from "../../components/ui-admin/button";
import { Input } from "../../components/ui-admin/input";
import { Label } from "../../components/ui-admin/label";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui-admin/avatar";
import { Mail, Phone, MapPin, Camera, KeyRound } from "lucide-react";


function ProfilePage() {
  return (
    <DashboardLayout title="Mon profil">
      <div className="grid gap-5 xl:grid-cols-3">
        <SectionCard className="text-center xl:col-span-1">
          <div className="relative mx-auto w-fit">
            <Avatar className="h-28 w-28">
              <AvatarImage src="https://i.pravatar.cc/200?img=68" />
              <AvatarFallback>AD</AvatarFallback>
            </Avatar>
            <button className="absolute bottom-1 right-1 grid h-9 w-9 place-items-center rounded-full bg-teal text-white shadow-soft hover:bg-teal/90">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <h3 className="mt-4 text-xl font-bold">Mariam Saadi</h3>
          <Pill tone="teal">Super Admin</Pill>
          <p className="mt-3 text-sm text-muted-foreground">Responsable plateforme & opérations</p>

          <div className="mt-6 space-y-2 text-left text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3"><Mail className="h-4 w-4 text-teal" /> mariam@qabas.io</div>
            <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3"><Phone className="h-4 w-4 text-teal" /> +33 6 12 34 56 78</div>
            <div className="flex items-center gap-3 rounded-xl bg-muted/40 p-3"><MapPin className="h-4 w-4 text-teal" /> Paris, France</div>
          </div>
        </SectionCard>

        <div className="xl:col-span-2 space-y-5">
          <SectionCard title="Informations personnelles">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5"><Label>Prénom</Label><Input defaultValue="Mariam" /></div>
              <div className="grid gap-1.5"><Label>Nom</Label><Input defaultValue="Saadi" /></div>
              <div className="grid gap-1.5"><Label>Email</Label><Input type="email" defaultValue="mariam@qabas.io" /></div>
              <div className="grid gap-1.5"><Label>Téléphone</Label><Input defaultValue="+33 6 12 34 56 78" /></div>
              <div className="grid gap-1.5 sm:col-span-2"><Label>Bio</Label>
                <textarea className="min-h-24 rounded-xl border border-border bg-background p-3 text-sm outline-none focus:border-teal/50 focus:ring-2 focus:ring-teal/15"
                  defaultValue="Passionnée par l'éducation et la technologie. Je supervise l'opération quotidienne de Qabas Academy." />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="outline" className="rounded-full">Annuler</Button>
              <Button className="rounded-full bg-teal text-white hover:bg-teal/90">Enregistrer</Button>
            </div>
          </SectionCard>

          <SectionCard title="Sécurité du compte">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-1.5"><Label>Mot de passe actuel</Label><Input type="password" placeholder="••••••••" /></div>
              <div></div>
              <div className="grid gap-1.5"><Label>Nouveau mot de passe</Label><Input type="password" placeholder="••••••••" /></div>
              <div className="grid gap-1.5"><Label>Confirmer</Label><Input type="password" placeholder="••••••••" /></div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button className="rounded-full bg-teal text-white hover:bg-teal/90"><KeyRound className="mr-1.5 h-4 w-4" /> Mettre à jour</Button>
            </div>
          </SectionCard>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default ProfilePage;
