import { AdvisoryLockTable } from './AdvisoryLockTable.js';

const advisory= new AdvisoryLockTable();

await Promise.all([
    (async () => {
        advisory.acquire(400, 'Alice');
        await new Promise((r)=> setTimeout(r,600));
        advisory.release(400, 'Alice');
    })(),
    advisory.acquire(400, 'Bob', {tryOnly: true}),
    (async()=>{
      advisory.acquire(400, 'Charlie');
      advisory.release(400,'Charlie')
    })(),
]);