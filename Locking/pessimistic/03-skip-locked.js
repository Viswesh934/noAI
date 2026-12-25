import { PessimisticRow } from './PessimisticRow.js';

async function claimAnyAvailableSeat(rows, workerName, workMs){

    for (const row of rows){
        if (row.data.status !=='available') continue;

        const gotLock = await row.acquire(workerName, {mode: 'SKIP_LOCKED'});

        if(!gotLock) continue;

        try{
            await new Promise((r)=> setTimeout(r,workMs));
            if(row.data.status == 'available'){
                row.data = {status: 'booked', bookedBy: workerName};
                console.log(`[${workerName}] Claimed ${row.id} via SKIP LOCKED!`);
                return row.id;
            }}
            finally{
                row.release(workerName, {mode: 'SKIP_LOCKED'})
            }
        }
        
        console.log(`[${workerName}] No unlocked available seats left.`);
        return null;

}

const coachSeats= [
  new PessimisticRow('seat-46', { status: 'available', bookedBy: null }),
  new PessimisticRow('seat-48', { status: 'available', bookedBy: null }),
]

await Promise.all([
  claimAnyAvailableSeat(coachSeats, 'Alice', 600),
  claimAnyAvailableSeat(coachSeats, 'Bob', 600),
  claimAnyAvailableSeat(coachSeats, 'Charlie', 600),
]);
