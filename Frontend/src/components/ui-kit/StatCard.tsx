import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

type Tone = "teal" | "green" | "yellow" | "red";

interface StatCardProps {
  label: string;
  value: string;
  delta: number;
  icon: LucideIcon;
  tone?: Tone;
}
const toneStyles: Record<
  Tone,
  {
    bg: string;
    text: string;
  }
> = {
  teal: {
    bg: "bg-[#D7EFF0]",
    text: "#B7E5D5",
  },

  green: {
    // keep green so old code doesn't break
    bg: "bg-[#CFE7E8]",
    text: "#10878B",
  },

  yellow: {
    bg: "bg-[#FCF3DE]",
    text: " #EFC358",
  },

  red: {
    bg: "bg-[#F26649]",
    text: "#F26649",
  },
};

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "teal",
}: StatCardProps) {

  const positive = delta >= 0;

  return (
    <div
      className="
        w-full
        rounded-[26px]
        border
        border-[#ECECEC]
        bg-white
        px-5
        py-4
        shadow-[0_2px_10px_rgba(0,0,0,0.03)]
      "
    >
      <div className="flex items-start gap-4">

        {/* ICON */}
        <div
          className={cn(
            "flex h-8 w-8 shrink-0 items-center justify-center rounded-full",
            toneStyles[tone].bg
          )}
        >
          <Icon
            className="h-4 w-4"
            style={{
              color: toneStyles[tone].text,
              stroke: toneStyles[tone].text,
            }}
          />
        </div>

        {/* CONTENT */}
        <div className="min-w-0 flex flex-col justify-between h-full">

          {/* LABEL */}
          <p className="text-[14px] font-semibold leading-5 text-[#6B7280]">
            {label}
          </p>

          {/* VALUE */}
          <h3 className="mt-2 text-[16px] font-bold leading-none tracking-tight text-[#111827]">
            {value}
          </h3>

          {/* DELTA */}
          <div className="mt-2 flex items-center gap-1 whitespace-nowrap text-[14px]">

            <span
  className={cn(
    "font-bold",
    delta < 0
      ? "text-red-600"
      : delta < 10
      ? "text-yellow-500"
      : "text-green-600"
  )}
>
  {delta > 0 ? "+" : ""}
  {delta}%
</span>
            <span className="text-[#4A6E75]">
              vs last month
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}