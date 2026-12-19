import redis from '#redis'

import {randomUUID} from "node:crypto"

const QUEUE = "notifications:atomic:scheduled"

for(let i=1; i<=5; i++){
    await redis.zAdd(QUEUE, {
        score: Date.now(),
        value: JSON.stringify({
            id: randomUUID(),
            message: `Notification ${i}`
        })
    })
}

await redis.quit()