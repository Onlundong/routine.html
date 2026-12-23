import { CalendarCheck } from "lucide-react";
import { SESSION_PRICE_LABEL, STUDIO_NAME } from "@/config/site";

type Props = { bookingUrl: string };

/** 최종 전환 배너. bookingUrl 은 src/config/site.ts 의 BOOKING_URL 이 page.tsx 를 통해 전달됩니다. */
export default function BookingBanner({ bookingUrl }: Props) {
  return (
    <section className="mx-6 mb-8 rounded-3xl bg-charcoal p-6 text-white">
      <p className="text-lg font-bold leading-snug">혼자서 감을 잡기 어렵다면?</p>
      <p className="mt-2 text-sm leading-relaxed text-white/75">
        {STUDIO_NAME} 1:1 무통증 움직임 체크({SESSION_PRICE_LABEL})로, 내 몸이 안전하게 움직이는 범위를
        함께 찾아드려요.
      </p>
      <a
        href={bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-4 font-semibold text-charcoal transition active:scale-[0.98]"
      >
        <CalendarCheck size={18} aria-hidden />
        1:1 무통증 움직임 체크 예약하기
      </a>
    </section>
  );
}
