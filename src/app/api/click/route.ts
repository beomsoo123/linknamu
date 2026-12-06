import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";

export const dynamic = "force-dynamic";

// 링크 id 형식만 허용 (영문 소문자, 숫자, -, _)
const ID_PATTERN = /^[a-z0-9_-]{1,32}$/;

// 링크별 클릭 수 조회
export async function GET() {
  const collectionPromise = getClicksCollection();
  if (!collectionPromise) return NextResponse.json({});

  try {
    const docs = await (await collectionPromise).find().toArray();
    return NextResponse.json(
      Object.fromEntries(docs.map((doc) => [doc._id, doc.count])),
    );
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return NextResponse.json({}, { status: 500 });
  }
}

// 클릭 1회 기록
export async function POST(request: Request) {
  const { id } = (await request.json().catch(() => ({}))) as { id?: string };
  if (!id || !ID_PATTERN.test(id)) {
    return NextResponse.json({ error: "알 수 없는 링크" }, { status: 400 });
  }

  const collectionPromise = getClicksCollection();
  if (!collectionPromise) {
    return NextResponse.json({ error: "MONGODB_URI 미설정" }, { status: 503 });
  }

  try {
    const result = await (await collectionPromise).findOneAndUpdate(
      { _id: id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ id, count: result?.count ?? 1 });
  } catch (error) {
    console.error("클릭 기록 실패", error);
    return NextResponse.json({ error: "기록 실패" }, { status: 500 });
  }
}
