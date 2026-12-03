import { MongoClient, type Db, type ObjectId } from "mongodb";
import type { StoredCard } from "./schema";
import type { Socials } from "./socials";

export type EntryDoc = {
  _id?: ObjectId;
  tokenHash: string;
  name: string;
  socials: Socials;
  email: string | null;
  me: StoredCard;
  twin: StoredCard;
  notifiedOf: ObjectId[];
  ipHash: string;
  createdAt: Date;
  updatedAt: Date;
};

export class ConfigError extends Error {}

type Cache = typeof globalThis & { _ttClient?: Promise<MongoClient>; _ttIndexes?: Promise<void> };
const g = globalThis as Cache;

function connect(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new ConfigError("MONGODB_URI is not set");
  g._ttClient ??= new MongoClient(uri, { maxPoolSize: 10, serverSelectionTimeoutMS: 8000 })
    .connect()
    .catch((e) => {
      g._ttClient = undefined;
      throw e;
    });
  return g._ttClient;
}

export async function getDb(): Promise<Db> {
  const db = (await connect()).db(process.env.MONGODB_DB || "twintrack");
  g._ttIndexes ??= ensureIndexes(db).catch((e) => {
    g._ttIndexes = undefined;
    throw e;
  });
  await g._ttIndexes;
  return db;
}

export const entries = (db: Db) => db.collection<EntryDoc>("entries");

async function ensureIndexes(db: Db) {
  const col = entries(db);
  await Promise.all([
    col.createIndex({ tokenHash: 1 }, { unique: true }),
    col.createIndex({ "me.cityKey": 1 }),
    col.createIndex({ "me.sign": 1, "me.age": 1 }),
    col.createIndex({ "twin.cityKey": 1 }),
    col.createIndex({ "twin.sign": 1, "twin.age": 1 }),
    col.createIndex({ createdAt: -1 }),
    db.collection("ratelimits").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 }),
  ]);
}
