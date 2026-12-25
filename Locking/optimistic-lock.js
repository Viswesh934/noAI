const db={
    seat42: {status: 'available', bookedBy: null, version: 1},
}

async function bookWithOptimisticLock(user,delayMs){
    // 1. Read current state+version

    const snapshot= {...db.seat42};
    console.log(`[${user}] Read version (${snapshot.version}) (${snapshot.status})`)

    if (snapshot.status!='available'){
        console.log(`[${user}] Already booked.`);
        return;
    }

    // 2. simulate user/network latency

    await new Promise((r) => setTimeout(r,delayMs));

    // 3. Atomic compare and swap (like: UPDATE seats SET .... WHERE id=42 and version=snapshot.version)
    if(db.seat42.version != snapshot.version){
        console.log(`[${user}] CONFLICT! Version changed (${snapshot.version} -> ${db.seat42.version}). Retrying/aborting.`);
        return;
    }

    db.seat42 = {
        status: 'booked',
        bookedBy: user,
        version: snapshot.version+1
    };
    console.log(`[${user}] Booked! New version : ${db.seat42.version}`);
}

await Promise.all([
    bookWithOptimisticLock('Alice', 200),
    bookWithOptimisticLock('Bob', 400),
])