import { LEAD_WEBHOOK_URL } from "@/config/site";
import type { Symptom } from "@/data/challenge";

export type Lead = {
  name: string;
  phone: string;
  symptom: Symptom;
  source: "day3-unlock" | "challenge-complete";
  createdAt: string;
};

const KEY = "onlundong:leads";
export const UNLOCK_KEY = "onlundong:unlocked";

/**
 * 리드 저장 함수 (UI와 분리).
 * 1) localStorage 보관  2) console 출력  3) LEAD_WEBHOOK_URL 이 있으면 POST
 * → Supabase / n8n 연결 시 이 함수 안의 fetch 부분만 수정하세요.
 */
export async function submitLead(input: Omit<Lead, "createdAt">): Promise<{ ok: boolean }> {
  const lead: Lead = { ...input, createdAt: new Date().toISOString() };

  try {
    const prev: Lead[] = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    localStorage.setItem(KEY, JSON.stringify([...prev, lead]));
  } catch {
    /* 사생활 보호 모드 등에서는 무시 */
  }
  console.log("[onlundong] lead submitted:", lead);

  if (LEAD_WEBHOOK_URL) {
    try {
      const res = await fetch(LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      return { ok: res.ok };
    } catch (e) {
      console.error("[onlundong] webhook failed", e);
      return { ok: false };
    }
  }
  return { ok: true };
}
