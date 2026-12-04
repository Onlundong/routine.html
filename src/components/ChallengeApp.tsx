"use client";

import { Check, Lock, Unlock } from "lucide-react";
import { useEffect, useState } from "react";
import BookingBanner from "./BookingBanner";
import BreathingPacer from "./BreathingPacer";
import ConditionCheck from "./ConditionCheck";
import LeadForm from "./LeadForm";
import VideoPlayer from "./VideoPlayer";
import { DAYS } from "@/data/challenge";
import { toEmbedUrl } from "@/lib/video";
import { UNLOCK_KEY } from "@/lib/leads";

export default function ChallengeApp({ bookingUrl }: { bookingUrl: string }) {
  const [active, setActive] = useState(1);
  const [unlocked, setUnlocked] = useState(false); // 알림 신청 완료
  const [trial, setTrial] = useState(false); // 체험 모드 토글
  const [completed, setCompleted] = useState<number[]>([]);

  useEffect(() => {
    try {
      if (localStorage.getItem(UNLOCK_KEY) === "1") setUnlocked(true);
      setCompleted(JSON.parse(localStorage.getItem("onlundong:done") ?? "[]"));
    } catch {}
  }, []);

  const day = DAYS.find((d) => d.day === active)!;
  const isOpen = (d: (typeof DAYS)[number]) => d.access === "free" || unlocked || trial;
  const open = isOpen(day);
  const finished = completed.includes(7);

  const markDone = () =>
    setCompleted((prev) => {
      if (prev.includes(active)) return prev;
      const next = [...prev, active];
      try {
        localStorage.setItem("onlundong:done", JSON.stringify(next));
      } catch {}
      return next;
    });

  const onUnlock = () => {
    try {
      localStorage.setItem(UNLOCK_KEY, "1");
    } catch {}
    setUnlocked(true);
  };

  return (
    <>
      <section id="player" className="scroll-mt-4 px-4 pb-10">
        <h2 className="mb-1 px-2 text-xl font-bold">7일 챌린지</h2>
        <p className="mb-4 px-2 text-sm text-charcoal-soft">모든 동작은 누운 자세에서, 통증 없는 범위로만.</p>

        {/* Day 탭 */}
        <div role="tablist" aria-label="챌린지 일차" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
          {DAYS.map((d) => {
            const locked = !isOpen(d);
            const sel = d.day === active;
            return (
              <button
                key={d.day}
                role="tab"
                aria-selected={sel}
                onClick={() => setActive(d.day)}
                className={`flex shrink-0 items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition ${
                  sel ? "bg-sage text-white" : "bg-white text-charcoal-soft ring-1 ring-sage/20"
                }`}
              >
                Day {d.day}
                {completed.includes(d.day) ? <Check size={14} /> : locked ? <Lock size={13} /> : null}
              </button>
            );
          })}
        </div>

        {/* 체험 모드 */}
        {!unlocked && (
          <button
            onClick={() => setTrial((t) => !t)}
            className="mb-3 mt-1 inline-flex items-center gap-1.5 px-2 text-xs text-sage underline underline-offset-2"
          >
            {trial ? <Lock size={12} /> : <Unlock size={12} />}
            체험 모드 {trial ? "끄기" : "켜기 (Day 3~7 미리보기)"}
          </button>
        )}

        <article className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-sage/10">
          <p className="text-xs font-medium text-sage">
            Day {day.day} · {day.posture} · {day.minutes}분
          </p>
          <h3 className="mt-1 text-lg font-bold leading-snug">{day.title}</h3>
          <p className="mt-1 text-sm text-charcoal-soft">{day.summary}</p>

          {open ? (
            <>
              <div className="mt-4">
                {toEmbedUrl(day.videoUrl) ? (
                  <VideoPlayer url={day.videoUrl} title={`Day ${day.day} ${day.title}`} />
                ) : (
                  <BreathingPacer
                    key={day.day}
                    inhale={day.inhale}
                    exhale={day.exhale}
                    totalMinutes={day.minutes}
                    onComplete={markDone}
                  />
                )}
              </div>
              {toEmbedUrl(day.videoUrl) && (
                <button
                  onClick={markDone}
                  className="mt-3 w-full rounded-xl border border-sage/30 py-2.5 text-sm text-sage"
                >
                  오늘 루틴 완료 표시
                </button>
              )}

              <ol className="mt-5 space-y-3">
                {day.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-light text-xs font-semibold text-sage">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
              <p className="mt-4 rounded-xl bg-ivory p-3 text-xs leading-relaxed text-charcoal-soft">💡 {day.tip}</p>

              <ConditionCheck key={day.day} day={day.day} />
            </>
          ) : (
            <div className="mt-4 flex aspect-video flex-col items-center justify-center rounded-2xl bg-ivory-deep text-center">
              <Lock className="mb-2 text-sage" />
              <p className="text-sm font-medium">Day 3~7은 알림 신청 후 열려요</p>
              <p className="mt-1 text-xs text-charcoal-soft">아래 폼을 작성하면 바로 잠금이 해제됩니다.</p>
            </div>
          )}
        </article>
        {trial && !unlocked && (
          <p className="mt-2 px-2 text-xs text-charcoal-soft">체험 모드로 열람 중이에요. 알림을 신청하면 매일 안내를 보내드려요.</p>
        )}
      </section>

      {/* 리드 수집: Day 3 이상 잠금 / 챌린지 완료 시 */}
      {(!unlocked && (!open || trial)) || finished ? (
        <section id="lead" className="px-4 pb-10">
          {!unlocked ? (
            <LeadForm
              source="day3-unlock"
              title="카카오톡/문자 알림 신청하고 Day 3~7 열기"
              description="매일 아침 그날의 루틴을 보내드리고, Day 3~7 영상을 바로 열어드려요."
              submitLabel="알림 신청하고 잠금 해제"
              onSuccess={onUnlock}
            />
          ) : (
            <LeadForm
              source="challenge-complete"
              title="7일 챌린지 완주를 축하해요 🎉"
              description="1:1 정밀 움직임 평가 방문 안내를 받아보세요."
              submitLabel="방문 안내 신청하기"
            />
          )}
        </section>
      ) : null}

      <BookingBanner bookingUrl={bookingUrl} />
    </>
  );
}
