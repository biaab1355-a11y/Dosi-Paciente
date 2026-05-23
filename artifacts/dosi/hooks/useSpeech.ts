import { useCallback, useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

export type SpeechState = "idle" | "playing" | "paused";

function getBestVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;
  const voices = window.speechSynthesis.getVoices();
  const ptBR = voices.filter((v) => v.lang === "pt-BR" || v.lang === "pt_BR");
  const female = ptBR.find(
    (v) =>
      /female|feminina|woman|francisca|luciana|catarina|ines|joana/i.test(
        v.name
      )
  );
  return female ?? ptBR[0] ?? voices.find((v) => v.lang.startsWith("pt")) ?? null;
}

export function useSpeech() {
  const [state, setState] = useState<SpeechState>("idle");
  const [currentText, setCurrentText] = useState("");
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const isWeb = Platform.OS === "web";

  useEffect(() => {
    if (!isWeb) return;
    // Pre-load voices
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.addEventListener?.("voiceschanged", () => {
        window.speechSynthesis.getVoices();
      });
    }
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isWeb]);

  const speak = useCallback(
    (text: string) => {
      if (!isWeb || typeof window === "undefined" || !window.speechSynthesis)
        return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "pt-BR";
      utterance.rate = 0.92;
      utterance.pitch = 1.1;
      utterance.volume = 1;

      const voice = getBestVoice();
      if (voice) utterance.voice = voice;

      utterance.onstart = () => {
        setState("playing");
        setCurrentText(text);
      };
      utterance.onend = () => {
        setState("idle");
        setCurrentText("");
      };
      utterance.onerror = () => {
        setState("idle");
        setCurrentText("");
      };
      utterance.onpause = () => setState("paused");
      utterance.onresume = () => setState("playing");

      utteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [isWeb]
  );

  const pause = useCallback(() => {
    if (!isWeb || typeof window === "undefined" || !window.speechSynthesis)
      return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setState("paused");
    }
  }, [isWeb]);

  const resume = useCallback(() => {
    if (!isWeb || typeof window === "undefined" || !window.speechSynthesis)
      return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setState("playing");
    }
  }, [isWeb]);

  const stop = useCallback(() => {
    if (!isWeb || typeof window === "undefined" || !window.speechSynthesis)
      return;
    window.speechSynthesis.cancel();
    setState("idle");
    setCurrentText("");
  }, [isWeb]);

  const replay = useCallback(() => {
    if (currentText) speak(currentText);
  }, [currentText, speak]);

  const toggle = useCallback(
    (text: string) => {
      if (state === "idle") {
        speak(text);
      } else if (state === "playing") {
        pause();
      } else if (state === "paused") {
        resume();
      }
    },
    [state, speak, pause, resume]
  );

  return { state, speak, pause, resume, stop, replay, toggle, currentText };
}
