import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useText } from "./ui";
export function useRotation(length: number, delay: number, blocked = false) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  useEffect(() => {
    if (length < 2 || paused || blocked) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % length);
    }, delay);
    return () => clearInterval(timer);
  }, [length, delay, paused, blocked, index]);
  return {
    index: length ? index % length : 0,
    setIndex,
    paused,
    toggle: () => setPaused((p) => !p),
  };
}
export function RotationControl({
  paused,
  toggle,
}: {
  paused: boolean;
  toggle: () => void;
}) {
  const l = useText();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={
        paused
          ? l("Resume slideshow", "Reanudar presentación", "Продовжити показ")
          : l("Pause slideshow", "Pausar presentación", "Призупинити показ")
      }
    >
      {paused ? <Play size={15} /> : <Pause size={15} />}
    </button>
  );
}
