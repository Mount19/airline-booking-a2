import dns from "dns";
import { MongoClient, Db } from "mongodb";

dns.setServers(["8.8.8.8", "1.1.1.1"]);

const mongoUri = process.env.MONGODB_URI ?? "";
const dbName = process.env.MONGODB_DB || "dairy_flat_air";

if (!mongoUri) {
  throw new Error("MONGODB_URI is missing");
}

type Cached = {
  client?: MongoClient;
  promise?: Promise<MongoClient>;
};

const globalWithMongo = global as typeof globalThis & {
  mongoCache?: Cached;
};

const cache = globalWithMongo.mongoCache || (globalWithMongo.mongoCache = {});

export async function getDb(): Promise<Db> {
  if (!cache.promise) {
    cache.client = new MongoClient(mongoUri, {
      serverSelectionTimeoutMS: 30000,
    });
    cache.promise = cache.client.connect();
  }

  const client = await cache.promise;
  return client.db(dbName);
}