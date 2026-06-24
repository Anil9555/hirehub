import Redis from "ioredis";
import { env } from "./env.js";

// Use REDIS_URL from env when available, otherwise skip initializing.
const redisUrl = process.env.REDIS_URL;

export const redisClient = redisUrl ? new Redis(redisUrl) : null;

export async function cacheSet(key: string, value: string, ttlSeconds?: number) {
  if (!redisClient) return;
  if (ttlSeconds) await redisClient.set(key, value, "EX", ttlSeconds);
  else await redisClient.set(key, value);
}

export async function cacheGet(key: string) {
  if (!redisClient) return null;
  return redisClient.get(key);
}

export async function cacheDel(key: string) {
  if (!redisClient) return;
  await redisClient.del(key);
}
