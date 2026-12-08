import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { linkIds } from "@/data/links";

export const dynamic = "force-dynamic";

// 모든 링크의 클릭 수를 한 번에 조회 → { github: 42, blog: 3, ... }
export async function GET() {
  const collectionPromise = getClicksCollection();
  if (!collectionPromise) {
    return NextResponse.json({ error: "MONGODB_URI 미설정" }, { status: 503 });
  }

  try {
    const docs = await (await collectionPromise)
      .find({ _id: { $in: Array.from(linkIds) } })
      .toArray();
    return NextResponse.json(
      Object.fromEntries(docs.map((doc) => [doc._id, doc.count])),
    );
  } catch (error) {
    console.error("클릭 수 조회 실패", error);
    return NextResponse.json({ error: "조회 실패" }, { status: 500 });
  }
}

// 클릭 1회 기록 (등록된 링크만 허용)
export async function POST(request: Request) {
  const { id } = (await request.json().catch(() => ({}))) as { id?: unknown };
  if (typeof id !== "string" || !linkIds.has(id)) {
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
