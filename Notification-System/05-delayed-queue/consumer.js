import redis from "#redis";

const QUEUE= "notifications:delayed"

while (true){
    const jobs= await redis.zRangeByScore(QUEUE, 0, Date.now())

    for (const job of jobs){
        const removed= await redis.zRem(QUEUE,job)

        if(removed==1){
            console.log("Delivered:", JSON.parse(job))
        }
    }
    await new Promise(resolve => setTimeout(resolve,1000))
}