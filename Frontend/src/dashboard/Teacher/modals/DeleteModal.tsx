import { Trash2 } from "lucide-react";
import { Modal, ModalFooter } from "./Modal";

interface DeleteModalProps {
  open: boolean;
  onClose: () => void;
  label: string;
  onConfirm: () => void;
}

export const DeleteModal = ({ open, onClose, label, onConfirm }: DeleteModalProps) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Confirm Delete" size="sm">
      <div className="flex flex-col items-center gap-4 text-center">
        <div className="h-14 w-14 rounded-full bg-[#F26649]/10 flex items-center justify-center">
          <Trash2 size={24} className="text-[#F26649]" strokeWidth={2} />
        </div>
        <p className="font-['Nunito'] text-[14px] font-semibold text-[#4A7D88] leading-relaxed max-w-[260px]">
          Are you sure you want to delete{" "}
          <span className="font-black text-[#065567]">"{label}"</span>?{" "}
          This action cannot be undone.
        </p>
      </div>
      <ModalFooter onClose={onClose} onConfirm={handleConfirm} confirmLabel="Delete" danger />
    </Modal>
  );
};
