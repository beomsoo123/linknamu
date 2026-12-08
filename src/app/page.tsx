import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import Snowfall from "@/components/Snowfall";
import ChristmasScene from "@/components/ChristmasScene";
import { profile } from "@/data/profile";
import { links } from "@/data/links";

export default function Home() {
  return (
    <>
      {/* 배경: 산타 썰매 · 트리 · 내리는 눈 */}
      <ChristmasScene />
      <Snowfall />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-16">
        <ThemeToggle />
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        {/* 클릭 수는 페이지가 열린 뒤 브라우저에서 한 번에 받아옵니다 */}
        <LinkList links={links} />

        <footer className="mt-auto pt-12 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
          ❄️ Happy New Year 2027 · 링크나무 ❄️
        </footer>
      </main>
    </>
  );
}
