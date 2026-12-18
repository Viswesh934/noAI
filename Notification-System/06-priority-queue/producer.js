import redis from "#redis";
import {randomUUID} from 'node:crypto';

const QUEUE= "notifications:priority"

const jobs=[
    {message: "Promotional Email", priority: 5},
    {message: "Order Update", priority: 4},
    {message: "Security Alert", priority: 1},
    {message: "OTP", priority: 2},
    {message: "Payment Successful", priority: 3},
]

for (const job of jobs){
    await redis.zAdd(QUEUE,{
        score: job.priority,
        value: JSON.stringify({
            id: randomUUID(),
            ...job
        })
    })
}

await redis.quit()


