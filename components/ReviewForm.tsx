"use client";

import { startTransition, useActionState, useEffect, useState, type FormEvent } from "react";
import Notice from "@/components/Notice";
import { addReview } from "@/app/buyers/[id]/actions";

// 확인 기록 입력 칸 — 검사는 서버 액션이 한다(maxLength · required를 두지 않는다).
const STATUSES = ["확인 필요", "확인 완료", "보류"];

export default function ReviewForm({ buyerId }: { buyerId: string }) {
  const [state, formAction, pending] = useActionState(addReview, { ok: false, message: "" });
  const [memo, setMemo] = useState("");

  // 저장되면 메모만 비운다(상태 · 별명은 남긴다).
  useEffect(() => {
    if (state.ok) setMemo("");
  }, [state]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    startTransition(() => formAction(data));
  }

  const over = memo.trim().length > 200;

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-lg border border-line p-4">
      <input type="hidden" name="buyerId" value={buyerId} />

      <fieldset>
        <legend className="text-sm text-muted">상태</legend>
        <div className="mt-1 flex flex-wrap gap-2">
          {STATUSES.map((s) => (
            <label
              key={s}
              className="flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-line px-3 text-sm text-ink has-[:checked]:border-accent has-[:checked]:bg-surface"
            >
              <input type="radio" name="status" value={s} defaultChecked={s === "확인 필요"} />
              {s}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="review-memo" className="text-sm text-muted">
          메모
        </label>
        <textarea
          id="review-memo"
          name="memo"
          rows={3}
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
          placeholder="예: 다음 주 입금 약속 — 전화로 확인"
          className="mt-1 block w-full rounded-md border border-line bg-bg p-2 text-ink"
        />
        <p className={`num mt-1 text-right text-sm ${over ? "font-semibold text-warn" : "text-muted"}`}>
          {memo.trim().length}/200
        </p>
      </div>

      <div>
        <label htmlFor="review-reviewer" className="text-sm text-muted">
          확인한 사람(별명)
        </label>
        <input
          id="review-reviewer"
          name="reviewer"
          type="text"
          placeholder="실명 대신 별명"
          className="mt-1 block min-h-11 w-full rounded-md border border-line bg-bg px-2 text-ink"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="min-h-11 rounded-md bg-accent px-4 font-semibold text-white disabled:opacity-60"
      >
        {pending ? "저장 중…" : "기록 남기기"}
      </button>

      {state.message ? <Notice tone={state.ok ? "ok" : "warn"} title={state.message} /> : null}
    </form>
  );
}
