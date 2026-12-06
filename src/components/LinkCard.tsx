"use client";

import { useState } from "react";
import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  initialCount?: number;
};

export default function LinkCard({ link, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);
  // mailto: 같은 링크는 새 탭을 열지 않습니다.
  const isExternal = link.url.startsWith("http");

  const handleClick = () => {
    // 페이지 이동을 막지 않도록 keepalive로 기록만 보냅니다.
    fetch("/api/click", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: link.id }),
      keepalive: true,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && setCount(data.count))
      .catch(() => {});
  };

  return (
    <a
      href={link.url}
      {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
      onClick={handleClick}
      className="group flex w-full items-center gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-3.5 shadow-[0_10px_30px_-14px_rgba(190,18,60,0.45)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:border-rose-200 hover:bg-white hover:shadow-[0_16px_36px_-14px_rgba(190,18,60,0.6)] active:scale-[0.99] dark:border-white/15 dark:bg-white/10 dark:hover:border-rose-300/40 dark:hover:bg-white/15"
    >
      {link.icon && (
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-rose-50 to-emerald-50 text-xl ring-1 ring-rose-100 transition group-hover:scale-105 dark:from-white/10 dark:to-white/5 dark:ring-white/10"
        >
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center font-semibold text-slate-700 dark:text-slate-100">
        {link.title}
      </span>
      {/* 아이콘과 균형을 맞추기 위한 오른쪽 공간 (클릭 수가 있으면 표시) */}
      {count === undefined ? (
        link.icon && <span className="w-10 shrink-0" aria-hidden />
      ) : (
        <span className="w-10 shrink-0 text-right text-xs text-slate-500 dark:text-slate-400">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
