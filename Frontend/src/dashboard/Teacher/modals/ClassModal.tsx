import { useState, useEffect } from "react";
import { Modal, ModalField, ModalFooter, inputCls } from "./Modal";
import type { ClassData } from "./useModal";

interface ClassModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (data: Pick<ClassData, "groupName" | "studentsCount" | "nextSession" | "accentColor" | "progressColor" | "sessionBg" | "sessionTextColor">) => void;
  initial?: ClassData;
}

const ACCENT_OPTIONS = [
  { label: "Green",  accent: "#4BBD97", progress: "bg-[#4BBD97]", sessionBg: "bg-[#EBF8F4]", sessionText: "text-[#4BBD97]", ring: "ring-[#4BBD97]", bg: "bg-[#4BBD97]" },
  { label: "Gold",   accent: "#EFC358", progress: "bg-[#EFC358]", sessionBg: "bg-[#FDF8EC]", sessionText: "text-[#EFC358]", ring: "ring-[#EFC358]", bg: "bg-[#EFC358]" },
  { label: "Coral",  accent: "#F26649", progress: "bg-[#F26649]", sessionBg: "bg-[#FDF3F0]", sessionText: "text-[#F26649]", ring: "ring-[#F26649]", bg: "bg-[#F26649]" },
  { label: "Teal",   accent: "#10878B", progress: "bg-[#10878B]", sessionBg: "bg-[#E5F3F5]", sessionText: "text-[#10878B]", ring: "ring-[#10878B]", bg: "bg-[#10878B]" },
];

const blank = { groupName: "", studentsCount: 10, nextSession: "", accentColor: "#4BBD97" };

export const ClassModal = ({ open, onClose, onSave, initial }: ClassModalProps) => {
  const isEdit = Boolean(initial);
  const [form, setForm] = useState(blank);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof blank, string>>>({});

  useEffect(() => {
    if (open) {
      setForm(initial
        ? { groupName: initial.groupName, studentsCount: initial.studentsCount, nextSession: initial.nextSession, accentColor: initial.accentColor }
        : blank
      );
      setErrors({});
    }
  }, [open, initial]);

  const set = <K extends keyof typeof form>(key: K, val: typeof form[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const validate = () => {
    const e: typeof errors = {};
    if (!form.groupName.trim()) e.groupName = "Group name is required.";
    if (form.studentsCount < 1) e.studentsCount = "At least 1 student.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    const opt = ACCENT_OPTIONS.find((o) => o.accent === form.accentColor) ?? ACCENT_OPTIONS[0];
    onSave({
      groupName: form.groupName,
      studentsCount: form.studentsCount,
      nextSession: form.nextSession,
      accentColor: `bg-[${opt.accent}]`,
      progressColor: opt.progress,
      sessionBg: opt.sessionBg,
      sessionTextColor: opt.sessionText,
    });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={isEdit ? "Edit Class" : "Create Class"}>
      <div className="flex flex-col gap-5">

        <ModalField label="Group Name" error={errors.groupName}>
          <input
            className={inputCls}
            placeholder="e.g. GROUP D"
            value={form.groupName}
            onChange={(e) => set("groupName", e.target.value)}
          />
        </ModalField>

        <ModalField label="Number of Students" error={errors.studentsCount}>
          <input
            type="number"
            min={1}
            className={inputCls}
            value={form.studentsCount}
            onChange={(e) => set("studentsCount", Number(e.target.value))}
          />
        </ModalField>

        <ModalField label="Next Session (optional)">
          <input
            className={inputCls}
            placeholder="e.g. Thu, May 7 · 4:00 PM"
            value={form.nextSession}
            onChange={(e) => set("nextSession", e.target.value)}
          />
        </ModalField>

        <ModalField label="Group Color">
          <div className="flex gap-3">
            {ACCENT_OPTIONS.map((o) => (
              <button
                key={o.accent}
                onClick={() => set("accentColor", o.accent)}
                title={o.label}
                className={`h-8 w-8 rounded-full ${o.bg} transition-all ring-offset-2 ${
                  form.accentColor === o.accent ? `ring-2 ${o.ring} scale-110` : "opacity-60 hover:opacity-90"
                }`}
              />
            ))}
          </div>
        </ModalField>

      </div>
      <ModalFooter onClose={onClose} onConfirm={handleSave} confirmLabel={isEdit ? "Update" : "Create"} />
    </Modal>
  );
};
