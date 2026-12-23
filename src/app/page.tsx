import Hero from "@/components/Hero";
import ChallengeApp from "@/components/ChallengeApp";
import { BOOKING_URL } from "@/config/site";

export default function Home() {
  // 예약 링크는 src/config/site.ts 의 BOOKING_URL 에서 수정
  return (
    <>
      <Hero />
      <ChallengeApp bookingUrl={BOOKING_URL} />
      <footer className="px-6 pb-10 pt-4 text-center text-xs leading-relaxed text-charcoal-soft">
        본 콘텐츠는 의료행위가 아닌 운동 가이드입니다.
        <br />
        통증이 심해지거나 저림·감각 저하가 지속되면 의료진과 상담하세요.
      </footer>
    </>
  );
}
