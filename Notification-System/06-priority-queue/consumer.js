import redis from "#redis";

const QUEUE= "notifications:priority"

while(true){
    const job =await redis.bzPopMin(QUEUE,0);

    if (!job) continue;

    console.log("Processing:", JSON.parse(job.value))
    
    await new Promise(resolve => setTimeout(resolve,1000))
}