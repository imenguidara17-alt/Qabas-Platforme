import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill } from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import { Wallet, CreditCard, AlertCircle, RotateCcw } from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { motion } from "framer-motion";


const cardVariants = {
  initial: { y: 0, scale: 1 },
  hover: {
    y: -6,
    scale: 1.02,
    transition: { type: "spring", stiffness: 300, damping: 20 },
  },
};

const trend = Array.from({ length: 14 }).map((_, i) => ({
  d: `D${i + 1}`,
  v: 800 + Math.round(Math.random() * 600 + i * 40),
}));

const tx = [
  { id: "TX-9821", c: "Aïcha M.", method: "Visa ••4521", amt: 19, st: "Successful", t: "green" as const, date: "Today · 14:32" },
  { id: "TX-9820", c: "Omar K.", method: "PayPal", amt: 29, st: "Successful", t: "green" as const, date: "Today · 13:11" },
  { id: "TX-9819", c: "Sara A.", method: "MC ••8843", amt: 99, st: "Failed", t: "red" as const, date: "Today · 10:08" },
  { id: "TX-9818", c: "Hamza Z.", method: "Visa ••1212", amt: 9, st: "Refunded", t: "yellow" as const, date: "Yesterday · 18:45" },
  { id: "TX-9817", c: "Lina K.", method: "Apple Pay", amt: 29, st: "Successful", t: "green" as const, date: "Yesterday · 11:22" },
];

function Payments() {
  return (
    <DashboardLayout title="Payments">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "MRR", value: "€31,540", delta: 9.2, tone: "teal" as const, icon: Wallet },
          { label: "Transactions (24h)", value: "412", delta: 6.8, tone: "green" as const, icon: CreditCard },
          { label: "Failures (24h)", value: "14", delta: -2.1, tone: "red" as const, icon: AlertCircle },
          { label: "Refunds", value: "€842", delta: 1.4, tone: "yellow" as const, icon: RotateCcw },
        ].map((card) => (
          <motion.div key={card.label} variants={cardVariants} initial="initial" whileHover="hover">
            <StatCard
              label={card.label}
              value={card.value}
              delta={card.delta}
              tone={card.tone}
              icon={card.icon}
            />
          </motion.div>
        ))}
      </div>

      <motion.div className="mt-6" variants={cardVariants} initial="initial" whileHover="hover">
        <SectionCard title="Daily Revenue (14 days)">
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={trend}>
                <defs>
                  <linearGradient id="pay" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--teal)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--teal)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.01 210)" vertical={false} />
                <XAxis dataKey="d" stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid var(--border)" }} />
                <Area type="monotone" dataKey="v" stroke="var(--teal)" strokeWidth={2.5} fill="url(#pay)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </motion.div>

      <motion.div className="mt-6" variants={cardVariants} initial="initial" whileHover="hover">
        <SectionCard title="Recent Transactions">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-[11px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-3 py-3">ID</th>
                  <th className="px-3 py-3">Client</th>
                  <th className="px-3 py-3">Method</th>
                  <th className="px-3 py-3">Amount</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {tx.map((t) => (
                  <tr key={t.id} className="border-t border-border/70 hover:bg-muted/40">
                    <td className="px-3 py-3.5 font-bold text-teal">{t.id}</td>
                    <td className="px-3 py-3.5">{t.c}</td>
                    <td className="px-3 py-3.5 text-muted-foreground">{t.method}</td>
                    <td className="px-3 py-3.5 font-bold">€{t.amt}</td>
                    <td className="px-3 py-3.5"><Pill tone={t.t}>{t.st}</Pill></td>
                    <td className="px-3 py-3.5 text-muted-foreground">{t.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      </motion.div>
    </DashboardLayout>
  );
}
export default Payments;
