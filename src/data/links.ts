import type { LinkItem } from "./profile";

// 링크 목록 — 여기에 추가/수정하면 페이지와 클릭 수 API에 모두 반영됩니다.
// id 는 클릭 수를 저장하는 키라서, 한 번 정하면 바꾸지 않는 게 좋아요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/beomsoo123", icon: "💻" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/gytn22", icon: "✍️" },
  { id: "email", title: "이메일", url: "mailto:gytn22@naver.com", icon: "✉️" },
];

export const linkIds = new Set(links.map((link) => link.id));
