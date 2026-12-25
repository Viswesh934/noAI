import { PessimisticRow } from './PessimisticRow.js';

async function readSeat(row, workerName, workMs){
    await row.acquire(workerName, {mode: 'SHARED'});
    try{
        console.log(`[${workerName}] Reading ${row.id}: ${row.data.status}`);
        await new Promise((r)=> setTimeout(r,workMs));
    }
    finally{
        row.release(workerName, {mode: 'SHARED'});
    }

}

async function writeSeat(row, workerName, workMs){
    await row.acquire(workerName, {mode: 'WAIT'})
    try{
    await new Promise((r) => setTimeout(r, workMs));
    row.data = { status: 'booked', bookedBy: workerName };
    console.log(`[${workerName}] Booked ${row.id}!`);
    }
    finally{
        row.release(workerName, { mode: 'WAIT' });
    }

}

const seat50 = new PessimisticRow('seat-50', { status: 'available', bookedBy: null });

await Promise.all([
  readSeat(seat50, 'Reader-1', 600),
  readSeat(seat50, 'Reader-2', 600),
  writeSeat(seat50, 'Writer-Alice', 400),
])