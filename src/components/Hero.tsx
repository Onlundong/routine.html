import { ArrowDown, Moon } from "lucide-react";

export default function Hero() {
  return (
    <section className="px-6 pb-12 pt-12">
      <p className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-sage-light px-3 py-1 text-xs font-medium text-sage">
        <Moon size={13} aria-hidden /> 오늘운동 왕십리점 · 7일 무통증 호흡 챌린지
      </p>
      <h1 className="text-[26px] font-bold leading-snug tracking-tight">
        스트레칭할수록 더 뻐근하고 저릿한 어깨, 억지로 늘리지 마세요.
      </h1>
      <p className="mt-5 text-[15px] leading-relaxed text-charcoal-soft">
        약 복용 중이거나 6개월 이상 통증이 이어진 분들을 위한, 누워서 숨만 쉬며 신경계를 진정시키는
        하루 5분 7일 챌린지
      </p>
      {/* 클릭 시 #player 로 부드럽게 스크롤 (globals.css 의 scroll-behavior: smooth) */}
      <a
        href="#player"
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl bg-sage px-5 py-4 text-base font-semibold text-white shadow-md transition active:scale-[0.98] hover:bg-sage-dark"
      >
        무료로 1일 차 영상 시작하기
        <ArrowDown size={18} aria-hidden />
      </a>
      <p className="mt-3 text-center text-xs text-charcoal-soft">회원가입 없이 바로 · 격한 동작 없음</p>
    </section>
  );
}
