import { useState } from "react";

/* ── Shared data shapes ────────────────────────────────────────────────────── */

export interface ModuleData {
  id: number;
  title: string;
  moduleNumber: number;
  status: "Published" | "Draft";
  currentLessons: number;
  totalLessons: number;
  durationWeeks: number;
  accentColor: string;
  progressColor: string;
}

export interface ClassData {
  id: number;
  groupName: string;
  studentsCount: number;
  progress: number;
  nextSession: string;
  accentColor: string;
  progressColor: string;
  sessionBg: string;
  sessionTextColor: string;
}

/* ── Discriminated union of every modal payload ────────────────────────────── */

export type ModalPayload =
  | { type: "add-module" }
  | { type: "edit-module"; data: ModuleData }
  | { type: "add-class" }
  | { type: "edit-class"; data: ClassData }
  | { type: "delete"; data: { label: string; onConfirm: () => void } }
  | { type: "add-session" };

/* ── Hook ──────────────────────────────────────────────────────────────────── */

export const useModal = () => {
  const [modal, setModal] = useState<ModalPayload | null>(null);

  const open = (payload: ModalPayload) => setModal(payload);
  const close = () => setModal(null);

  // Type-safe helpers
  const is = <T extends ModalPayload["type"]>(type: T) =>
    modal?.type === type;

  return { modal, open, close, is };
};
