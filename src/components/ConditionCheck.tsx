"use client";

import { useState } from "react";
import { CONDITION_FEEDBACK } from "@/data/challenge";

export default function ConditionCheck({ day }: { day: number }) {
  const [picked, setPicked] = useState<string | null>(null);
  const fb = CONDITION_FEEDBACK.find((f) => f.id === picked);

  return (
    <div className="mt-6">
      <h3 className="mb-3 text-sm font-semibold">오늘의 컨디션 체크</h3>
      <div className="flex flex-col gap-2">
        {CONDITION_FEEDBACK.map((f) => (
          <button
            key={`${day}-${f.id}`}
            onClick={() => setPicked(f.id)}
            aria-pressed={picked === f.id}
            className={`rounded-xl border px-4 py-3 text-left text-sm transition active:scale-[0.99] ${
              picked === f.id
                ? "border-sage bg-sage text-white"
                : "border-sage/30 bg-white text-charcoal hover:border-sage"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>
      {fb && (
        <p className="mt-3 animate-fadeUp rounded-xl bg-sage-light p-4 text-sm leading-relaxed text-charcoal" role="status">
          {fb.message}
        </p>
      )}
    </div>
  );
}
