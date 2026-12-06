export type LinkItem = {
  id: string;
  title: string;
  url: string;
  icon?: string;
};

export type Profile = {
  name: string;
  bio: string;
  image: string;
};

// 프로필 정보 (링크 목록은 src/app/page.tsx 의 links 에 있습니다)
export const profile: Profile = {
  name: "김범수",
  bio: "풀스택 개발자 / 요즘 AI 개발에 관심이 많아요",
  image: "/profile.svg",
};
