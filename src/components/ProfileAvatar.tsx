"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

type Props = {
  name: string;
  image: string;
};

// 빌드 시점에 결정됩니다: npm run dev 일 때만 사진 변경이 가능합니다.
const CAN_EDIT = process.env.NODE_ENV === "development";

export default function ProfileAvatar({ name, image }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [src, setSrc] = useState(image);
  const [uploading, setUploading] = useState(false);

  const photo = (
    <Image
      src={src}
      alt={`${name} 프로필 사진`}
      width={112}
      height={112}
      priority
      unoptimized
      className="h-28 w-28 rounded-full border-4 border-white object-cover dark:border-slate-900"
    />
  );

  if (!CAN_EDIT) return photo;

  const handleChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = ""; // 같은 사진을 다시 골라도 동작하도록 초기화
    if (!file) return;

    // 업로드가 끝나기 전에 미리보기부터 보여줍니다.
    const previewUrl = URL.createObjectURL(file);
    const previous = src;
    setSrc(previewUrl);
    setUploading(true);

    try {
      const body = new FormData();
      body.append("file", file);
      const res = await fetch("/api/profile-image", { method: "POST", body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "업로드 실패");
      setSrc(data.image);
      router.refresh();
    } catch (error) {
      setSrc(previous);
      alert(error instanceof Error ? error.message : "사진을 바꾸지 못했어요");
    } finally {
      URL.revokeObjectURL(previewUrl);
      setUploading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        aria-label="프로필 사진 바꾸기"
        className="group relative block rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-rose-300"
      >
        {photo}
        <span className="absolute inset-1 flex flex-col items-center justify-center rounded-full bg-black/45 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="text-xl">📷</span>
          {uploading ? "올리는 중…" : "사진 변경"}
        </span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        onChange={handleChange}
        className="hidden"
      />
    </>
  );
}
