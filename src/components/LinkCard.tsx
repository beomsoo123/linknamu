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
      className="flex w-full items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-5 py-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] dark:border-neutral-700 dark:bg-neutral-800"
    >
      {link.icon && <span className="text-xl" aria-hidden>{link.icon}</span>}
      <span className="flex-1 text-center font-medium">{link.title}</span>
      {count !== undefined && (
        <span className="text-xs text-neutral-500 dark:text-neutral-400">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
