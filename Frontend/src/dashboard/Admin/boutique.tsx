import type { ReactNode } from "react";
import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import { Button } from "../../components/ui-admin/button";
import { Plus, Package, ShoppingBag, TrendingUp, Boxes, Pencil, Trash2 } from "lucide-react";

type PillTone = "teal" | "green" | "yellow" | "red";
const pillToneClasses: Record<PillTone, string> = {
  teal: "bg-teal/10 text-teal",
  green: "bg-green/10 text-green",
  yellow: "bg-yellow/10 text-yellow",
  red: "bg-red/10 text-red",
};

function Pill({ tone, children }: { tone: PillTone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] ${pillToneClasses[tone]}`}>
      {children}
    </span>
  );
}


const products = [
  { name: "Coffret Alphabet Arabe", cat: "Livres", price: 24.9, stock: 142, tone: "teal" as const },
  { name: "Cahier Tajweed", cat: "PDFs", price: 9.9, stock: 320, tone: "green" as const },
  { name: "Kit Apprentissage 5+", cat: "Kits", price: 49.0, stock: 38, tone: "yellow" as const },
  { name: "Cours Premium Annuel", cat: "Cours", price: 199.0, stock: 999, tone: "teal" as const },
  { name: "Sourates Illustrées", cat: "Livres", price: 19.5, stock: 84, tone: "green" as const },
  { name: "Abonnement Famille", cat: "Abos", price: 29.0, stock: 999, tone: "red" as const },
];

function Boutique() {
  return (
    <DashboardLayout title="Boutique">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Produits" value="84" delta={4.1} tone="teal" icon={Package} />
        <StatCard label="Ventes (30j)" value="1 284" delta={11.4} tone="green" icon={ShoppingBag} />
        <StatCard label="Revenus (30j)" value="€18 420" delta={9.6} tone="yellow" icon={TrendingUp} />
        <StatCard label="Stock faible" value="6" delta={-2.4} tone="red" icon={Boxes} />
      </div>

      <div className="mt-6 mb-4 flex items-center justify-between">
        <h3 className="text-lg font-bold">Catalogue</h3>
        <Button className="rounded-full bg-teal text-white hover:bg-teal/90"><Plus className="mr-1.5 h-4 w-4" /> Ajouter un produit</Button>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((p, i) => (
          <SectionCard key={i} className="!p-0 overflow-hidden">
            <div className={`relative h-40 bg-gradient-to-br from-${p.tone}/30 via-${p.tone}/15 to-background`}>
              <div className="absolute right-3 top-3"><Pill tone={p.tone}>{p.cat}</Pill></div>
              <div className="absolute inset-0 grid place-items-center">
                <Package className={`h-16 w-16 text-${p.tone} opacity-50`} />
              </div>
            </div>
            <div className="p-4">
              <h4 className="text-[15px] font-bold">{p.name}</h4>
              <div className="mt-1 flex items-center justify-between">
                <div className="text-xl font-bold text-teal">€{p.price.toFixed(2)}</div>
                <span className="text-xs text-muted-foreground">Stock: <b className={p.stock < 50 ? "text-red" : "text-foreground"}>{p.stock}</b></span>
              </div>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 rounded-full"><Pencil className="mr-1.5 h-3.5 w-3.5" /> Modifier</Button>
                <Button size="sm" variant="outline" className="rounded-full text-red hover:text-red"><Trash2 className="h-3.5 w-3.5" /></Button>
              </div>
            </div>
          </SectionCard>
        ))}
      </div>
    </DashboardLayout>
  );
}

export default Boutique;
