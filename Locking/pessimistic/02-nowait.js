import { PessimisticRow } from './PessimisticRow.js';

async function tryBookSeat(row, workerName, workMs){
    try{
        await row.acquire(workerName, {mode: 'NOWAIT'});
    }
    catch (err){
        console.log(err.message);
        return;
    }

    try{
        await new Promise((r) => setTimeout(r, workMs));
        row.data = {status: 'booked', bookedBy: workerName};
        console.log(`[${workerName}] Booked ${row.id}!`)
    }
    finally{
        row.release(workerName, {mode: 'NOWAIT'})
    }

}

const seat44= new PessimisticRow('seat-44', { status: 'available', bookedBy: null });

await Promise.all([
  tryBookSeat(seat44, 'Alice', 800),
  tryBookSeat(seat44, 'Bob', 400),
]);