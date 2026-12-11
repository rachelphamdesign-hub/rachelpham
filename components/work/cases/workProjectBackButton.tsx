"use client";

import { useRouter } from "next/navigation";

export function WorkProjectBackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== "undefined" && window.history.length > 1) {
          router.back();
          return;
        }
        router.push("/");
      }}
      className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[13px] font-medium shadow-[var(--shadow-sm)] backdrop-blur transition-opacity hover:opacity-80"
      style={{
        color: "var(--text-primary)",
        borderColor: "var(--border-subtle)",
        background: "var(--nav-bg)",
      }}
      aria-label="Go back"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path
          d="M8.5 3L4.5 7l4 4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      Back
    </button>
  );
}
