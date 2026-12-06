import { NextResponse } from "next/server";
import { readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const EXT_BY_TYPE: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

// 내 PC에서 `npm run dev`로 실행할 때만 프로필 사진을 바꿀 수 있습니다.
// 배포된 사이트에서는 방문자가 사진을 바꾸지 못하도록 막습니다.
export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "로컬 개발 환경에서만 변경할 수 있어요" }, { status: 403 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "사진 파일이 없어요" }, { status: 400 });
  }

  const ext = EXT_BY_TYPE[file.type];
  if (!ext) {
    return NextResponse.json({ error: "JPG, PNG, WEBP, GIF 사진만 올릴 수 있어요" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "5MB 이하 사진만 올릴 수 있어요" }, { status: 400 });
  }

  const publicDir = path.join(process.cwd(), "public");

  // 이전에 올린 사진은 지우고 새 사진만 남깁니다.
  for (const name of await readdir(publicDir)) {
    if (name.startsWith("profile-photo.")) await unlink(path.join(publicDir, name));
  }

  const fileName = `profile-photo.${ext}`;
  await writeFile(path.join(publicDir, fileName), Buffer.from(await file.arrayBuffer()));

  // 캐시된 예전 사진이 보이지 않도록 버전을 붙여 경로를 저장합니다.
  const image = `/${fileName}?v=${Date.now()}`;
  await writeFile(
    path.join(process.cwd(), "src/data/profile-image.json"),
    JSON.stringify({ image }, null, 2) + "\n",
  );

  return NextResponse.json({ image });
}
