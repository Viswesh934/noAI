import redis from '#redis'


const WINDOW=10000

const SCHEDULE= "notifications:batch:schedule"

async function addNotification(userId, event){

    const key=`notifications:batch:${userId}`;

    await redis.rPush(key,JSON.stringify(event))

    await redis.zAdd(
        SCHEDULE,
        {
            score: Date.now()+WINDOW,
            value: key
        },
        {NX: true}
    );
}

for (let i=1; i<=5; i++){
    await addNotification(101,{
        actor: `User ${i}`,
        action: "liked your post"
    })
    console.log(`Event ${i} added`);

    await new Promise(resolve => setTimeout(resolve,1000))
}

await redis.quit()