import redis from '#redis'
import { randomUUID } from "node:crypto";

const QUEUE="notifications:retry"

const job={
    id: randomUUID(),
    message: "Payment successful",
    attempt: 0
};

await redis.zAdd(QUEUE,{
    score: Date.now(),
    value: JSON.stringify(job)
})

await redis.quit()
