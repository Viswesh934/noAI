import { PessimisticRow } from './PessimisticRow.js';

async function bookSeat(row,workerName, workMs){
    await row.acquire(workerName, {mode: 'WAIT'});

    try{
        console.log(`[${workerName}] Reading ${row.id}: ${row.data.status}`);
        await new Promise((r) => setTimeout(r, workMs));

        if (row.data.status !== 'available'){
            console.log(`[${workerName}] ${row.id} already booked by ${row.data.bookedBy}.`);
            return;
        }

        row.data = {status : 'booked', bookedBy: workerName};
        console.log(`[${workerName}] Booked ${row.id}`);
    }

    finally{
        row.release(workerName, {mode: 'WAIT'})
    }

}

const seat42= new PessimisticRow('seat-42', {status: 'available', bookedBy: null});
await Promise.all([
  bookSeat(seat42, 'Alice', 800),
  bookSeat(seat42, 'Bob', 400),
  bookSeat(seat42, 'Charlie', 400),
])