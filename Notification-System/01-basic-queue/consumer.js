import redis from "#redis"

const QUEUE = "notifications:queue";

while(true){

    const job= await redis.brPop(QUEUE,0)

    if (!job) continue

    const notification= JSON.parse(job.element)

    console.log("Processing:", notification)

    //simulate notification delivery
    await new Promise(resolve => setTimeout(resolve,1000))

    console.log("delivered", notification.id)

}