import redis from "#redis";
import {randomUUID} from 'node:crypto';

const QUEUE= "notifications:delayed"

for(let i=1;i<=5;i++){
    const notification={
        id: randomUUID,
        message: `Message ${i}`
    }

    await redis.zAdd(QUEUE,{
        score: Date.now()+i*5000,
        value: JSON.stringify(notification)
    })
    console.log(`scheduled in ${i*5} seconds`)
}

await redis.quit()


