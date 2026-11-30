import { useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";
export const dailyRates = [75, 125, 200, 350, 500, 750, 1000];
export function Choice({
  title,
  value,
  options,
  onChange,
}: {
  title: string;
  value: string;
  options: { value: string; text: string }[];
  onChange: (value: string) => void;
}) {
  const root = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node))
        root.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  function dismiss() {
    if (root.current) {
      root.current.open = false;
      root.current.querySelector("summary")?.focus();
    }
  }
  return (
    <details
      className="atlas-choice"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape") dismiss();
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget))
          e.currentTarget.open = false;
      }}
    >
      <summary
        aria-label={
          title + " · " + (options.find((o) => o.value === value)?.text ?? "")
        }
      >
        {options.find((o) => o.value === value)?.text}
        <ChevronDown size={14} />
      </summary>
      <div className="choice-items">
        {options.map((o) => (
          <button
            type="button"
            key={o.value}
            aria-pressed={value === o.value}
            onClick={() => {
              onChange(o.value);
              dismiss();
            }}
          >
            {o.text}
            {value === o.value && <Check size={14} />}
          </button>
        ))}
      </div>
    </details>
  );
}
