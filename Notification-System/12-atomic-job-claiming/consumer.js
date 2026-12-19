import redis from '#redis'

import {readFileSync} from "node:fs"

const SCHEDULED = "notifications:atomic:scheduled"
const PROCESSING= "notifications:atomic:processing"

const script = readFileSync(
    new URL("./claim.lua", import.meta.url),
    "utf8"
)

const LEASE = 30000;

while (true){
    const job = await redis.eval(script,{
        keys: [SCHEDULED, PROCESSING],
        arguments: [
            String(Date.now()),
            String(LEASE)
        ]
    });

    if(!job){
        await new Promise(resolve =>
            setTimeout(resolve,500)
        )
        continue;
    }

    console.log("Claimed:", JSON.parse(job));

    await new Promise(resolve=>
        setTimeout(resolve,3000)
    )

    await redis.zRem(PROCESSING, job)

    console.log("Completed:", JSON.parse(job).id);
}