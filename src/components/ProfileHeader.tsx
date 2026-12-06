import Image from "next/image";

type Props = {
  name: string;
  bio: string;
  image: string;
};

export default function ProfileHeader({ name, bio, image }: Props) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={112}
        height={112}
        priority
        unoptimized={image.endsWith(".svg")}
        className="h-28 w-28 rounded-full border-4 border-white object-cover shadow-md dark:border-neutral-800"
      />
      <h1 className="mt-4 text-2xl font-bold">{name}</h1>
      {/* 소개글은 "/" 기준으로 줄을 나눠 가운데 정렬합니다 */}
      <p className="mt-1 text-center leading-relaxed text-neutral-600 dark:text-neutral-400">
        {bio.split("/").map((line, i) => (
          <span key={i} className="block">
            {line.trim()}
          </span>
        ))}
      </p>
    </header>
  );
}
