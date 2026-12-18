import redis from '#redis'

const LIMIT=3

const WINDOW=60

async function sendNotification(userId, message){

    const key= `notifications:throttle:${userId}`;

    const count=await redis.incr(key)

    if(count==1){
        await redis.expire(key, WINDOW)
    }

    if(count>LIMIT){
        console.log("Throttled:", message)
        return
    }
    console.log("Delivered:", message)

}

for(let i=1;i<=5;i++){
    await sendNotification(101, `Notification${i}`)
}

await redis.quit()

