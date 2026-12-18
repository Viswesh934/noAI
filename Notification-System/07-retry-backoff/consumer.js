import redis from "#redis";
import { getRetryDelay } from "./backoff.js";

const QUEUE="notifications:retry"

const MAX_RETRIES= 5


async function deliver(job){
    // Simulate an unreliable notification provider

    if(Math.random()<0.7){
        throw new Error("Provider unavailable")
    }

    console.log("Delivered:", job.message)
}

while(true){
    const jobs= await redis.zRangeByScore(QUEUE, 0, Date.now());

    for (const raw of jobs){

        const removed= await redis.zRem(QUEUE, raw)

        if(!removed) continue

        const job= JSON.parse(raw)

        try{
            await deliver(job)
        }
        catch(error){

            if (job.attempt>MAX_RETRIES){
                console.log("Retries exhausted", job.id)
                continue;
            }

            const delay= getRetryDelay(job.attempt)

            job.attempt++;

            await redis.zAdd(QUEUE,{
                score: Date.now()+delay,
                value: JSON.stringify(job)
            });

            console.log(`Retry ${job.attempt} in ${delay} ms`)
        }



    }

    await new Promise(resolved => setTimeout(resolved,500))
}