import redis from '#redis'

const STREAM= "notification-stream"
const GROUP= "notification-workers"
const CONSUMER="recovery-worker";
const MIN_IDLE_TIME=10000;

let cursor= "0-0";

while(true){
    const result= await redis.xAutoClaim(
        STREAM,
        GROUP,
        CONSUMER,
        MIN_IDLE_TIME,
        cursor,
        {COUNT: 10}
    );

    cursor= result.nextId;

    for(const {id,message} of result.messages){

        console.log("Recovered", id, message);

        // Simulate notification delivery
        await new Promise(resolve=>
            setTimeout(resolve,1000)
        )

        await redis.xAck(STREAM, GROUP, id);

        console.log("Acknowledged:", id)
    }

    if (cursor==="0-0"){
        await new Promise(resolve =>
            setTimeout(resolve, 2000)
        );
    }


}

