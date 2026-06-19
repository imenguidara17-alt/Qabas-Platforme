import React, { createContext, useContext, useState, useEffect } from "react";
import { children } from "../dashboard/Parent/src/lib/qabas-mock";

interface KidContextType {
  selectedChildId: string;
  selectedChild: (typeof children)[0] | null;
  setSelectedChildId: (id: string) => void;
}

const KidContext = createContext<KidContextType | undefined>(undefined);

export function KidProvider({ children: childrenComponents }: { children: React.ReactNode }) {
  const [selectedChildId, setSelectedChildId] = useState<string>(() => {
    return localStorage.getItem("selectedChildId") || "yacine";
  });

  const selectedChild = children.find((child) => child.id === selectedChildId) || children[0];

  useEffect(() => {
    localStorage.setItem("selectedChildId", selectedChildId);
  }, [selectedChildId]);

  return (
    <KidContext.Provider
      value={{
        selectedChildId,
        selectedChild,
        setSelectedChildId,
      }}
    >
      {childrenComponents}
    </KidContext.Provider>
  );
}

export function useKid() {
  const context = useContext(KidContext);
  if (context === undefined) {
    throw new Error("useKid must be used within a KidProvider");
  }
  return context;
}