import redis from "../redis.js";
import { getFromDB } from "../db.js";

class Cache {
    async get(key) {
        const cached = await redis.get(key);

        if (cached !== null) {
            return JSON.parse(cached);
        }

        const data = await getFromDB(key);

        if (data !== null) {
            await redis.set(key, JSON.stringify(data), {
                EX: 60
            });
        }

        return data;
    }
}

const cache = new Cache();

// Application doesn't manage cache misses
console.log(await cache.get("user:1"));

await redis.quit();