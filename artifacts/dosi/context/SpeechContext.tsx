import React, { createContext, useContext } from "react";
import { useSpeech, SpeechState } from "@/hooks/useSpeech";

interface SpeechContextValue {
  state: SpeechState;
  speak: (text: string) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  replay: () => void;
  toggle: (text: string) => void;
  currentText: string;
}

const SpeechContext = createContext<SpeechContextValue>({
  state: "idle",
  speak: () => {},
  pause: () => {},
  resume: () => {},
  stop: () => {},
  replay: () => {},
  toggle: () => {},
  currentText: "",
});

export function SpeechProvider({ children }: { children: React.ReactNode }) {
  const speech = useSpeech();
  return (
    <SpeechContext.Provider value={speech}>{children}</SpeechContext.Provider>
  );
}

export function useSpeechContext() {
  return useContext(SpeechContext);
}
