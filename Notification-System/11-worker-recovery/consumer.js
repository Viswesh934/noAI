import redis from '#redis'

const STREAM= "notification-stream"
const GROUP= "notification-workers"

const CONSUMER= process.argv[2] || "worker-1"

try{
    await redis.xGroupCreate(STREAM, GROUP, "0",{
        MKSTREAM: true
    })
}

catch(error){
    if(!error.message.includes("BUSYGROUP")){
        throw error
    }
}

while(true){
    const result = await redis.xReadGroup(
        GROUP,
        CONSUMER,
        [{key: STREAM, id:">"}],
        {COUNT: 1, BLOCK: 0}
    );

    if(!result) continue

    for (const stream of result){
      for (const {id,message} of stream.messages){
        console.log("Processing", id, message)
        
        await new Promise(resolve=> setTimeout(resolve,3000))


      await redis.xAck(STREAM,GROUP, id)

      console.log("Acknowledged:", id)
            }
    }
}