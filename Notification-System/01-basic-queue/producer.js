import redis from "#redis"
import {randomUUID} from "node:crypto"

const QUEUE='notifications:queue'

for (let i=1; i<=5; i++){
    const notification={
        id: randomUUID(),
        userId: i,
        message: `Hello user ${i}`,
        channel: "email",
    }

    await redis.lPush(
        QUEUE,
        JSON.stringify(notification)
    )

    console.log("Queued:", notification.id)
}

await redis.quit()