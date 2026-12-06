import ProfileAvatar from "@/components/ProfileAvatar";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 레드 · 골드 · 그린 크리스마스 링 */}
      <div className="rounded-full bg-gradient-to-br from-rose-500 via-amber-300 to-emerald-500 p-1 shadow-[0_12px_40px_-10px_rgba(225,29,72,0.55)]">
        {/* key: 사진 경로가 바뀌면 새 사진으로 다시 그립니다 */}
        <ProfileAvatar key={image} name={name} image={image} />
      </div>

      <span className="mt-5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold tracking-wide text-rose-600 shadow-sm backdrop-blur dark:bg-white/10 dark:text-rose-300">
        🎄 Merry Christmas
      </span>

      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-800 dark:text-white">
        {name}
      </h1>

      {/* 소개글은 "/" 기준으로 줄을 나눠 가운데 정렬합니다 */}
      <p className="mt-2 text-center leading-relaxed text-slate-600 dark:text-slate-300">
        {bio.split("/").map((line, i) => (
          <span key={i} className="block">
            {line.trim()}
          </span>
        ))}
      </p>
    </header>
  );
}
