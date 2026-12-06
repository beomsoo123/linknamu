import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

// 개발 모드에서 핫 리로드 때마다 연결이 새로 생기지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export function getClicksCollection() {
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }

  return globalForMongo._mongoClientPromise.then((client) =>
    client
      .db(process.env.MONGODB_DB ?? "linknamu")
      .collection<{ _id: string; count: number }>("clicks"),
  );
}
