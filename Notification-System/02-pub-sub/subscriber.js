import redis from '#redis'


await redis.subscribe(
    "notification:events",
    (message)=>{
        const notification= JSON.parse(message)
        console.log("Received:", notification)
    }
)