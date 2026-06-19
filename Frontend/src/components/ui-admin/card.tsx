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
    iconBg: string;
    iconText: string;
    delta: string;
  }
> = {
  teal: {
    iconBg: "bg-cyan-100",
    iconText: "text-cyan-700",
    delta: "text-green-600",
  },

  green: {
    iconBg: "bg-emerald-100",
    iconText: "text-emerald-700",
    delta: "text-green-600",
  },

  yellow: {
    iconBg: "bg-yellow-100",
    iconText: "text-yellow-700",
    delta: "text-green-600",
  },

  red: {
    iconBg: "bg-red-100",
    iconText: "text-red-600",
    delta: "text-red-600",
  },
};

export function StatCard({
  label,
  value,
  delta,
  icon: Icon,
  tone = "teal",
}: StatCardProps) {
  const isPositive = delta >= 0;

  return (
    <div
      className="
        rounded-[28px]
        border
        border-gray-100
        bg-white
        px-7
        py-6
        shadow-sm
        transition-all
        duration-300
        hover:shadow-md
      "
    >
      <div className="flex items-start justify-between">

        {/* LEFT */}
        <div className="flex items-start gap-4">

          {/* ICON */}
          <div
            className={cn(
              "flex h-14 w-14 items-center justify-center rounded-full",
              toneStyles[tone].iconBg,
              toneStyles[tone].iconText
            )}
          >
            <Icon className="h-7 w-7" />
          </div>

          {/* TEXT */}
          <div>

            {/* LABEL */}
            <p className="text-[15px] font-semibold text-gray-500">
              {label}
            </p>

            {/* VALUE */}
            <h3 className="mt-2 text-[42px] font-bold leading-none tracking-tight text-gray-800">
              {value}
            </h3>

            {/* DELTA */}
            <div className="mt-4 flex items-center text-[15px]">

              <span
                className={cn(
                  "font-bold",
                  isPositive ? "text-green-600" : "text-red-600"
                )}
              >
                {isPositive ? "+" : ""}
                {delta}%
              </span>

              <span className="ml-1 text-gray-400">
                vs last month
              </span>
            </div>
          </div>
        </div>

        {/* TOP RIGHT ICON BUTTON */}
        <div
          className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-xl
            bg-gray-100
          "
        >
          <Icon className="h-4 w-4 text-gray-500 opacity-70" />
        </div>
      </div>
    </div>
  );
}