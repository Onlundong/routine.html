"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  inhale: number; // 들숨 초
  exhale: number; // 날숨 초
  totalMinutes: number; // 전체 세션 길이
  onComplete?: () => void;
};

type Phase = "idle" | "inhale" | "exhale";

/** 4초 들이마시기 - 7초 내쉬기 호흡 가이드 원 + 세션 타이머 */
export default function BreathingPacer({ inhale, exhale, totalMinutes, onComplete }: Props) {
  const total = totalMinutes * 60;
  const [running, setRunning] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [phaseLeft, setPhaseLeft] = useState(inhale);
  const [remaining, setRemaining] = useState(total);
  const [cycles, setCycles] = useState(0);
  const phaseRef = useRef<Phase>("idle");
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;

  const reset = () => {
    setRunning(false);
    setPhase("idle");
    phaseRef.current = "idle";
    setPhaseLeft(inhale);
    setRemaining(total);
    setCycles(0);
  };

  // Day 전환 등 props 변경 시 초기화
  useEffect(reset, [inhale, exhale, total]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!running) return;
    if (phaseRef.current === "idle") {
      phaseRef.current = "inhale";
      setPhase("inhale");
      setPhaseLeft(inhale);
    }
    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          setRunning(false);
          setPhase("idle");
          phaseRef.current = "idle";
          doneRef.current?.();
          return 0;
        }
        return r - 1;
      });
      setPhaseLeft((p) => {
        if (p > 1) return p - 1;
        if (phaseRef.current === "inhale") {
          phaseRef.current = "exhale";
          setPhase("exhale");
          return exhale;
        }
        phaseRef.current = "inhale";
        setPhase("inhale");
        setCycles((c) => c + 1);
        return inhale;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, inhale, exhale]);

  const label = phase === "inhale" ? "코로 들이마셔요" : phase === "exhale" ? "천천히 내쉬어요" : "준비되셨나요?";
  const scale = phase === "inhale" ? 1 : phase === "exhale" ? 0.55 : 0.55;
  const dur = phase === "inhale" ? inhale : phase === "exhale" ? exhale : 0.6;
  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");

  return (
    <div className="flex aspect-video w-full flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-sage-light to-ivory-deep p-3">
      <div className="flex w-full items-center justify-between text-xs text-charcoal-soft">
        <span>호흡 {cycles}회</span>
        <span className="tabular-nums">남은 시간 {mm}:{ss}</span>
      </div>

      <div className="relative flex h-[132px] w-[132px] items-center justify-center" aria-live="polite">
        <div
          className="absolute inset-0 rounded-full bg-sage/25"
          style={{ transform: `scale(${scale})`, transition: `transform ${dur}s ease-in-out` }}
        />
        <div
          className="absolute inset-3 rounded-full bg-sage/60"
          style={{ transform: `scale(${scale})`, transition: `transform ${dur}s ease-in-out` }}
        />
        <div className="relative text-center text-white">
          <div className="text-3xl font-bold tabular-nums">{phase === "idle" ? "4·7" : phaseLeft}</div>
        </div>
      </div>

      <div className="flex w-full items-center justify-between">
        <p className="text-sm font-medium text-sage">{label}</p>
        <div className="flex gap-2">
          <button
            onClick={reset}
            aria-label="처음부터"
            className="rounded-full bg-white/70 p-2 text-charcoal-soft active:scale-95"
          >
            <RotateCcw size={16} />
          </button>
          <button
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? "일시정지" : "시작"}
            className="flex items-center gap-1 rounded-full bg-sage px-4 py-2 text-sm font-semibold text-white active:scale-95"
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
            {running ? "일시정지" : "시작"}
          </button>
        </div>
      </div>
    </div>
  );
}
