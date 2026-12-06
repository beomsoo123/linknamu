import ProfileHeader from "@/components/ProfileHeader";
import LinkCard from "@/components/LinkCard";
import ThemeToggle from "@/components/ThemeToggle";
import Snowfall from "@/components/Snowfall";
import ChristmasScene from "@/components/ChristmasScene";
import { profile, type LinkItem } from "@/data/profile";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/beomsoo123", icon: "💻" },
  { id: "blog", title: "블로그", url: "https://blog.naver.com/gytn22", icon: "✍️" },
  { id: "email", title: "이메일", url: "mailto:gytn22@naver.com", icon: "✉️" },
];

async function getCounts(): Promise<Record<string, number> | null> {
  const collectionPromise = getClicksCollection();
  if (!collectionPromise) return null;
  try {
    const docs = await (await collectionPromise).find().toArray();
    return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return null;
  }
}

export default async function Home() {
  const counts = await getCounts();

  return (
    <>
      {/* 배경: 산타 썰매 · 트리 · 내리는 눈 */}
      <ChristmasScene />
      <Snowfall />

      <main className="relative z-10 mx-auto flex min-h-screen w-full max-w-md flex-col px-5 py-16">
        <ThemeToggle />
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />

        <ul className="mt-10 flex flex-col gap-4">
          {links.map((link) => (
            <li key={link.id}>
              {/* DB가 연결돼 있지 않으면 클릭 수는 표시하지 않습니다 */}
              <LinkCard link={link} initialCount={counts ? (counts[link.id] ?? 0) : undefined} />
            </li>
          ))}
        </ul>

        <footer className="mt-auto pt-12 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
          ❄️ Happy New Year 2027 · 링크나무 ❄️
        </footer>
      </main>
    </>
  );
}
