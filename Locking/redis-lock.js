import redis from '#redis'
import {randomUUID} from 'node:crypto'

const RELEASE_LOCK_LUA = `
if redis.call("GET", KEYS[1])== ARGV[1] then
   return redis.call("DEL", KEYS[1])
else
    return 0
end  
   `


async function acquireLock(key, ttlMs=5000){
    const token = randomUUID();

    // NX only sets if not exists, PX= expire in milliseconds

    const result = await redis.set(key, token, {NX:true, PX:ttlMs});
    return result === 'OK'? token : null
}


async function releaseLock(key,token){
    return await redis.eval(RELEASE_LOCK_LUA,{
        keys: [key],
        arguments: [token],
    });
}


// Two workers racing for the same row

async function tryBookSeat(workerName){
    const lockKey = 'lock:seat:42';

    const token = await acquireLock(lockKey,4000);

    if(!token){
        console.log(`[${workerName}] Failed to acquire lock. Seat is busy`);
        return;
    }

    try{
        console.log(`[${workerName}] Lock acquired booking seat ..`);
        await new Promise((r) => setTimeout(r,1500)) //Simulate db work
        console.log(`[${workerName}] Seat booked successfully.`);
    }
    finally{
        const released = await releaseLock(lockKey,token);
        console.log(`[${workerName}] Lock released`, released==1)
    }
}

await Promise.all([
    tryBookSeat('Worker-A'),
    tryBookSeat('Worker-B')
])

await redis.quit()