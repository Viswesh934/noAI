// Simulates row-level pessimistic locks:
// - WAIT        -> SELECT ... FOR UPDATE (exclusive, blocks others)
// - NOWAIT      -> SELECT ... FOR UPDATE NOWAIT (exclusive, fails immediately)
// - SKIP_LOCKED -> SELECT ... FOR UPDATE SKIP LOCKED (exclusive, skips busy rows)
// - SHARED      -> SELECT ... FOR SHARE (multiple readers allowed; writers wait)

export class PessimisticRow {
  constructor(id, initialData) {
    this.id = id;
    this.data = initialData;
    this.writerLocked = false;
    this.activeReaders = 0;
    this.waitQueue = [];
  }

  async acquire(workerName, { mode = 'WAIT' } = {}) {
    if (mode == 'SHARED') {
      if (!this.writerLocked) {
        this.activeReaders++;
        console.log(`[${workerName}] Acquired SHARED lock on ${this.id} (readers: ${this.activeReaders}).`);
        return;
      }

      console.log(`[${workerName}] ${this.id} has an exclusive lock. Reader waiting...`);
      await new Promise((resolve) => this.waitQueue.push(resolve));
      this.activeReaders++;
      console.log(`[${workerName}] Woke up and acquired shared lock on ${this.id} (readers: ${this.activeReaders}).`);
      return true;
    }

    const isFree = !this.writerLocked && this.activeReaders === 0;

    if (isFree){
        this.writerLocked = true;
        console.log(`[${workerName}] Acquired EXCLUSIVE lock on ${this.id} (${mode}).`);
        return true;
    }

    if(mode==='NOWAIT'){
        throw new Error(`[${workerName}] LockNotAvailable on ${this.id} (NOWAIT)`);
    }

    if(mode==='SKIP_LOCKED'){
        console.log(`[${workerName}] ${this.id} is Locked -> skipping.`);
        return false;
    }

    console.log(`[${workerName}] ${this.id} is locked. Writer waiting in queue...`);
    await new Promise((resolve) => this.waitQueue.push({ resolve, type: 'EXCLUSIVE' }));
    console.log(`[${workerName}] Woke up and acquired EXCLUSIVE lock on ${this.id}.`);
    return true    
  }

  release(workerName, {mode = 'WAIT'}={}) {
    if (mode === 'SHARED') {
      this.activeReaders --;
      console.log(`[${workerName}] Released SHARED lock on ${this.id} (readers left: ${this.activeReaders}).`);
      if (this.activeReaders >0) return;
    } else {
      this.writerLocked= false;
      console.log(`[${workerName}] Released EXCLUSIVE lock on ${this.id}.`);
    }
    this._flushQueue();
  }

  _flushQueue(){
    if (this.waitQueue.length === 0) return;
    
    const next = this.waitQueue[0];

    if(next.type === 'SHARED'){
        //wake all consecutive waiting readers together

        while (this.waitQueue.length>0 && this.waitQueue[0].type === 'SHARED'){
            this.waitQueue.shift().resolve();
        }
    }
    else if (this.activeReaders === 0 && !this.writerLocked){
        this.waitQueue.shift().resolve();
    }

  }
}

