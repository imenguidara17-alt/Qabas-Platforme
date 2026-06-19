import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface KidToastProps {
  show: boolean;
  message: string;
  emoji?: string;
  color?: string;
  onClose: () => void;
  duration?: number;
}

export const KidToast = ({
  show,
  message,
  emoji = "✅",
  color = "bg-[#065567]",
  onClose,
  duration = 2600,
}: KidToastProps): JSX.Element => {
  useEffect(() => {
    if (!show) return;
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [show, onClose, duration]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.88 }}
          transition={{ type: "spring", stiffness: 420, damping: 28 }}
          className={`fixed bottom-24 xl:bottom-8 left-1/2 z-[60] -translate-x-1/2 flex items-center gap-3 rounded-2xl ${color} px-5 py-3.5 shadow-[0_12px_36px_rgba(0,0,0,0.25)] text-white pointer-events-none`}
        >
          <span className="text-xl">{emoji}</span>
          <p className="font-bold text-sm whitespace-nowrap">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
