import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  quantity: string;
  time: string;
  instructions: string;
  bestTime: string;
  warning: string;
  taken: boolean;
  color: string;
  icon: string;
}

interface MedicationsContextValue {
  medications: Medication[];
  markTaken: (id: string) => void;
  markUntaken: (id: string) => void;
  totalDoses: number;
  takenDoses: number;
  nextDose: Medication | null;
}

const INITIAL_MEDICATIONS: Medication[] = [
  {
    id: "1",
    name: "Omeprazol 20mg",
    dosage: "20mg",
    quantity: "1 cápsula",
    time: "08:00",
    instructions: "Tomar com um copo de água antes do café da manhã.",
    bestTime: "Tomar pela manhã",
    warning: "Não consumir com antiácidos",
    taken: false,
    color: "#60A5FA",
    icon: "sun",
  },
  {
    id: "2",
    name: "Ibuprofeno 600mg",
    dosage: "600mg",
    quantity: "1 comprimido",
    time: "14:00",
    instructions: "Tomar com um copo de água após as refeições.",
    bestTime: "Tomar à tarde",
    warning: "Não consumir bebida alcoólica",
    taken: false,
    color: "#F97316",
    icon: "cloud",
  },
  {
    id: "3",
    name: "Complexo B",
    dosage: "1 cápsula",
    quantity: "1 cápsula",
    time: "20:00",
    instructions: "Tomar com um copo de água após o jantar.",
    bestTime: "Tomar à noite",
    warning: "Pode causar urina amarela",
    taken: false,
    color: "#A855F7",
    icon: "moon",
  },
  {
    id: "4",
    name: "Antibioticina 500mg",
    dosage: "500mg",
    quantity: "1 comprimido",
    time: "22:00",
    instructions: "Tomar com um copo de água.",
    bestTime: "Tomar à noite",
    warning: "Não consumir bebida alcoólica",
    taken: false,
    color: "#EC4899",
    icon: "moon",
  },
];

const MedicationsContext = createContext<MedicationsContextValue>({
  medications: [],
  markTaken: () => {},
  markUntaken: () => {},
  totalDoses: 0,
  takenDoses: 0,
  nextDose: null,
});

export function MedicationsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [medications, setMedications] =
    useState<Medication[]>(INITIAL_MEDICATIONS);

  useEffect(() => {
    AsyncStorage.getItem("dosi_medications").then((val) => {
      if (val) {
        try {
          const saved = JSON.parse(val) as { id: string; taken: boolean }[];
          setMedications((prev) =>
            prev.map((m) => {
              const s = saved.find((s) => s.id === m.id);
              return s ? { ...m, taken: s.taken } : m;
            })
          );
        } catch {}
      }
    });
  }, []);

  const persist = useCallback((meds: Medication[]) => {
    AsyncStorage.setItem(
      "dosi_medications",
      JSON.stringify(meds.map((m) => ({ id: m.id, taken: m.taken })))
    );
  }, []);

  const markTaken = useCallback(
    (id: string) => {
      setMedications((prev) => {
        const updated = prev.map((m) =>
          m.id === id ? { ...m, taken: true } : m
        );
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const markUntaken = useCallback(
    (id: string) => {
      setMedications((prev) => {
        const updated = prev.map((m) =>
          m.id === id ? { ...m, taken: false } : m
        );
        persist(updated);
        return updated;
      });
    },
    [persist]
  );

  const takenDoses = medications.filter((m) => m.taken).length;
  const totalDoses = medications.length;

  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const nextDose =
    medications.find((m) => {
      if (m.taken) return false;
      const [h, min] = m.time.split(":").map(Number);
      return h * 60 + (min ?? 0) >= currentMinutes;
    }) ?? medications.find((m) => !m.taken) ?? null;

  return (
    <MedicationsContext.Provider
      value={{ medications, markTaken, markUntaken, totalDoses, takenDoses, nextDose }}
    >
      {children}
    </MedicationsContext.Provider>
  );
}

export function useMedications() {
  return useContext(MedicationsContext);
}
