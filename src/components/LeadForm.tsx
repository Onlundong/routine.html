"use client";

import { CheckCircle2, Loader2 } from "lucide-react";
import { useState } from "react";
import { SYMPTOMS, type Symptom } from "@/data/challenge";
import { submitLead, type Lead } from "@/lib/leads";

type Props = {
  source: Lead["source"];
  title: string;
  description: string;
  submitLabel: string;
  onSuccess?: () => void;
};

export default function LeadForm({ source, title, description, submitLabel, onSuccess }: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [symptom, setSymptom] = useState<Symptom | "">("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/\D/g, "");
    if (!name.trim()) return setError("이름을 입력해 주세요.");
    if (!/^01\d{8,9}$/.test(digits)) return setError("휴대폰 번호를 정확히 입력해 주세요.");
    if (!symptom) return setError("가장 불편한 증상을 선택해 주세요.");
    setError("");
    setLoading(true);
    const res = await submitLead({ name: name.trim(), phone: digits, symptom, source });
    setLoading(false);
    if (!res.ok) return setError("전송에 실패했어요. 잠시 후 다시 시도해 주세요.");
    setDone(true);
    onSuccess?.();
  };

  if (done) {
    return (
      <div className="rounded-2xl bg-sage-light p-6 text-center">
        <CheckCircle2 className="mx-auto mb-2 text-sage" size={32} />
        <p className="font-semibold">신청이 완료되었어요</p>
        <p className="mt-1 text-sm text-charcoal-soft">카카오톡/문자로 안내드릴게요.</p>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border border-sage/30 bg-white px-4 py-3 text-base outline-none focus:border-sage focus:ring-2 focus:ring-sage/20";

  return (
    <form onSubmit={handle} className="rounded-2xl border border-sage/20 bg-white p-5" noValidate>
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-charcoal-soft">{description}</p>

      <label className="mt-4 block text-sm font-medium">
        이름
        <input className={`${input} mt-1`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      </label>
      <label className="mt-3 block text-sm font-medium">
        연락처
        <input
          className={`${input} mt-1`}
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          inputMode="tel"
          autoComplete="tel"
          placeholder="010-0000-0000"
        />
      </label>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium">현재 가장 불편한 증상</legend>
        <div className="mt-2 flex flex-col gap-2">
          {SYMPTOMS.map((s) => (
            <label
              key={s}
              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                symptom === s ? "border-sage bg-sage-light" : "border-sage/30 bg-white"
              }`}
            >
              <input
                type="radio"
                name={`symptom-${source}`}
                className="accent-[#4A6B5D]"
                checked={symptom === s}
                onChange={() => setSymptom(s)}
              />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-sage px-5 py-4 font-semibold text-white transition active:scale-[0.98] hover:bg-sage-dark disabled:opacity-60"
      >
        {loading && <Loader2 size={18} className="animate-spin" />}
        {submitLabel}
      </button>
      <p className="mt-2 text-center text-[11px] text-charcoal-soft">입력하신 정보는 챌린지 안내 목적으로만 사용됩니다.</p>
    </form>
  );
}
