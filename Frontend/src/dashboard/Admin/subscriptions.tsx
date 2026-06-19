import { DashboardLayout } from "../../layouts/DashboardLayout";
import { SectionCard , Pill} from "../../components/ui-kit/SectionCard";
import { StatCard } from "../../components/ui-kit/StatCard";
import { motion } from "framer-motion";
import {
  Repeat,
  TrendingUp,
  Users,
  AlertTriangle,
  Check,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";


const plans = [
  {
    name: "Qabas Family",
    price: "$30",
    subs: 980,
    color: "teal" as const,
    features: [
      "Up to 4 children",
      "All programs",
      "Planning",
      "Live Sessions",
      "Child Resources",
      "Homework",
      "Assessment",
    ],
  },
  {
    name: "Road",
    price: "$10",
    subs: 980,
    color: "green" as const,
    features: [
      "1 child (ages 6–9)",
      "Planning",
      "Live Sessions",
      "Child Resources",
      "Homework",
      "Assessment",
    ],
  },
  {
    name: "Premium",
    price: "€19",
    subs: 412,
    color: "yellow" as const,
    features: [
      "1 child (ages 10–12)",
      "Planning",
      "Live Sessions",
      "Child Resources",
      "Homework",
      "Assessment",
    ],
  },
  {
    name: "Baraem Qabas",
    price: "$25",
    subs: 412,
    color: "red" as const,
    features: [
      "1 child (ages 10–12)",
      "Planning",
      "Live Sessions",
      "Child Resources",
      "Homework",
      "Assessment",
    ],
  },
];

const chart = [
  { m: "May", basic: 980, family: 720, premium: 280, school: 60 },
  { m: "Jun", basic: 1040, family: 780, premium: 310, school: 68 },
  { m: "Jul", basic: 1120, family: 840, premium: 340, school: 72 },
  { m: "Aug", basic: 1180, family: 890, premium: 370, school: 78 },
  { m: "Sep", basic: 1210, family: 940, premium: 392, school: 82 },
  { m: "Oct", basic: 1240, family: 980, premium: 412, school: 86 },
];

const colorMap = {
  teal: "text-teal-500",
  green: "text-green-500",
  yellow: "text-yellow-500",
  red: "text-red-500",
};

const cardHover = {
  whileHover: {
    y: -6,
    scale: 1.02,
  },
  transition: {
    type: "spring",
    stiffness: 300,
    damping: 20,
  },
};

function Subs() {
  return (
    <DashboardLayout title="Subscriptions">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <motion.div {...cardHover}>
          <StatCard
            label="Active subscribers"
            value="2 718"
            delta={8.4}
            tone="teal"
            icon={Repeat}
          />
        </motion.div>
        <motion.div {...cardHover}>
          <StatCard
            label="MRR"
            value="€31 540"
            delta={9.2}
            tone="green"
            icon={TrendingUp}
          />
        </motion.div>
        <motion.div {...cardHover}>
          <StatCard
            label="New (7d)"
            value="146"
            delta={12.1}
            tone="yellow"
            icon={Users}
          />
        </motion.div>
        <motion.div {...cardHover}>
          <StatCard
            label="Refund requests"
            value="8"
            delta={-1.2}
            tone="red"
            icon={AlertTriangle}
          />
        </motion.div>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {plans.map((p) => (
          <motion.div key={p.name} {...cardHover}>
            <SectionCard className="text-center">
              <Pill tone={p.color}>{p.name}</Pill>

              <div className="mt-3 text-3xl font-bold">
                {p.price}
                <span className="text-sm font-medium text-muted-foreground">
                  /month
                </span>
              </div>

              <div className="mt-1 text-xs text-muted-foreground">
                {p.subs.toLocaleString()} subscribers
              </div>

              <ul className="mt-4 space-y-2 text-left text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <Check className={`h-4 w-4 ${colorMap[p.color]}`} />
                    {f}
                  </li>
                ))}
              </ul>
            </SectionCard>
          </motion.div>
        ))}
      </div>

      <motion.div {...cardHover}>
        <SectionCard className="mt-6" title="Subscription Growth">
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={chart} barSize={18}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="oklch(0.92 0.01 210)"
                  vertical={false}
                />
                <XAxis
                  dataKey="m"
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="var(--muted-foreground)"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid var(--border)",
                  }}
                />
                <Bar
                  dataKey="basic"
                  stackId="a"
                  fill="var(--teal)"
                  radius={[0, 0, 0, 0]}
                />
                <Bar dataKey="family" stackId="a" fill="var(--green)" />
                <Bar dataKey="premium" stackId="a" fill="var(--yellow)" />
                <Bar
                  dataKey="school"
                  stackId="a"
                  fill="var(--red)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </SectionCard>
      </motion.div>
    </DashboardLayout>
  );
}
export default Subs;
