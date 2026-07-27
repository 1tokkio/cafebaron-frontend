"use client";

import { useEffect, useState } from "react";
import { hours } from "@/lib/content";

function getStatus() {
  const now = new Date();
  const day = now.getDay();
  const weekend = day === 0 || day === 6;
  const mins = now.getHours() * 60 + now.getMinutes();
  const schedule = weekend ? hours.weekend : hours.weekday;
  const isOpen = mins >= schedule.openMin && mins < schedule.closeMin;
  return {
    isOpen,
    text: isOpen ? `Abierto ahora · Cierra ${schedule.close}` : `Cerrado ahora · Abre ${schedule.open}`,
  };
}

export function OpenStatus() {
  const [status, setStatus] = useState<{ isOpen: boolean; text: string } | null>(null);

  useEffect(() => {
    // Computed client-side only: the open/closed state depends on the
    // visitor's local clock, which must not be baked into the SSR HTML.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(getStatus());
    const id = setInterval(() => setStatus(getStatus()), 60_000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="border-t border-cream/14 bg-ink/55 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-3.5">
        <span
          className={`h-2.5 w-2.5 rounded-full ${status?.isOpen ? "bg-open" : "bg-closed"}`}
          style={{
            boxShadow: `0 0 0 3px ${status?.isOpen ? "rgba(95,164,99,.25)" : "rgba(192,132,87,.25)"}`,
          }}
        />
        <span className="text-sm font-medium tracking-[0.01em] text-cream">
          {status?.text ?? "Consultando horario…"}
        </span>
      </div>
    </div>
  );
}
