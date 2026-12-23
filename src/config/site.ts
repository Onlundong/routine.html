/**
 * ✏️ 여기만 수정하면 됩니다 (사이트 전역 설정)
 *
 * - BOOKING_URL : 「1:1 무통증 움직임 체크(77,000원)」 예약 링크 (네이버 예약, 카카오 채널 등)
 * - LEAD_WEBHOOK_URL : 리드 저장용 웹훅 (n8n / Supabase Edge Function 등). 비워두면 localStorage + console만 사용
 * - 영상 URL은 src/data/challenge.ts 의 각 Day `videoUrl` 에서 수정
 */
export const BOOKING_URL =
  "https://m.booking.naver.com/booking/5/bizes/1648680/items/7891682?area=pll&lang=ko&theme=place";
export const LEAD_WEBHOOK_URL = ""; // 예: "https://n8n.example.com/webhook/onlundong-lead"
export const STUDIO_NAME = "오늘운동 왕십리점";
export const SESSION_PRICE_LABEL = "77,000원";
