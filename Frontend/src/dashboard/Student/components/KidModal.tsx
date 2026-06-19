import { type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface KidModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  maxWidth?: string;
}

export const KidModal = ({ open, onClose, title, children, maxWidth = "max-w-lg" }: KidModalProps): JSX.Element => {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 24 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className={`relative w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-[28px] bg-white shadow-[0_32px_80px_rgba(0,0,0,0.22)]`}
            >
              {title && (
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E6F4F5] bg-white px-6 py-4 rounded-t-[28px]">
                  <h3 className="font-black text-[#065567] text-lg">{title}</h3>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={onClose}
                    className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#E6F4F5] text-[#4A7D88] hover:bg-[#D0EAEC] transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </motion.button>
                </div>
              )}
              <div className="p-6">{children}</div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
