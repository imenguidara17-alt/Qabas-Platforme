import { motion } from "framer-motion";

interface KidProgressBarProps {
  value: number;
  label?: string;
  color?: string;
  height?: string;
  showLabel?: boolean;
}

export const KidProgressBar = ({
  value,
  label,
  color = "bg-[#10878b]",
  height = "h-3",
  showLabel = true,
}: KidProgressBarProps): JSX.Element => {
  return (
    <div className="space-y-1.5">
      {showLabel && label && (
        <div className="flex items-center justify-between text-xs font-bold text-[#065567]">
          <span>{label}</span>
          <span className="text-[#10878b]">{value}%</span>
        </div>
      )}
      <div className={`${height} w-full overflow-hidden rounded-full bg-[#E5F6F7]`}>
        <motion.div
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={100}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.1, ease: [0.34, 1.56, 0.64, 1], delay: 0.2 }}
          className={`${height} rounded-full ${color}`}
        />
      </div>
    </div>
  );
};
