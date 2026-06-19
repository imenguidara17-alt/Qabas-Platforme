import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

const sizeClass = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-lg" } as const;

export const Modal = ({ open, onClose, title, children, size = "md" }: ModalProps) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-[2px] p-4"
          onClick={onClose}
        >
          <motion.div
            key="panel"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 14 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className={`bg-white rounded-[28px] w-full ${sizeClass[size]} shadow-[0_24px_60px_rgba(6,85,103,0.18)] overflow-hidden`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-7 pt-7 pb-5 border-b border-slate-100">
              <h3 className="font-['Nunito'] text-[18px] font-black text-[#065567]">{title}</h3>
              <button
                onClick={onClose}
                className="h-8 w-8 flex items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-[#065567] transition-colors"
                aria-label="Close"
              >
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>

            {/* Body */}
            <div className="px-7 py-6">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

/* ── Reusable form helpers ─────────────────────────────────────────────────── */

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

export const ModalField = ({ label, error, children }: FieldProps) => (
  <div className="flex flex-col gap-1.5">
    <label className="font-['Nunito'] text-[12px] font-black uppercase tracking-wider text-[#4A7D88]">
      {label}
    </label>
    {children}
    {error && <p className="text-[11px] font-bold text-[#F26649]">{error}</p>}
  </div>
);

export const inputCls =
  "w-full px-4 py-2.5 rounded-xl bg-[#F7FBFC] border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#10878B]/30 focus:border-[#10878B] font-['Nunito'] text-[14px] font-semibold text-[#065567] transition-shadow placeholder:text-slate-300";

interface ModalFooterProps {
  onClose: () => void;
  onConfirm: () => void;
  confirmLabel?: string;
  danger?: boolean;
}

export const ModalFooter = ({ onClose, onConfirm, confirmLabel = "Save", danger = false }: ModalFooterProps) => (
  <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 mt-6">
    <button
      onClick={onClose}
      className="px-5 py-2.5 rounded-full font-['Nunito'] font-extrabold text-[13px] text-[#065567] bg-slate-100 hover:bg-slate-200 transition-colors"
    >
      Cancel
    </button>
    <button
      onClick={onConfirm}
      className={`px-6 py-2.5 rounded-full font-['Nunito'] font-extrabold text-[13px] text-white transition-colors ${
        danger
          ? "bg-[#F26649] hover:bg-[#d9523a]"
          : "bg-[#10878B] hover:bg-[#0c6b6e]"
      }`}
    >
      {confirmLabel}
    </button>
  </div>
);
