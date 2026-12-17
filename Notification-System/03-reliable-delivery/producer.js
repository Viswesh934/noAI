import redis from '#redis'

const STREAM= "notification-stream"

for (let i=1; i<=5; i++){
    const id= await redis.xAdd(STREAM, "*",{
        userId: String(i),
        message: `Hello ${i}`,
        channel: 'email'
    }
    )
    
    console.log("Published:", id)
}

await redis.quit()

