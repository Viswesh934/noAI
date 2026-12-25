// Simulates row-level pessimistic locks:
// - WAIT        -> SELECT ... FOR UPDATE (exclusive, blocks others)
// - NOWAIT      -> SELECT ... FOR UPDATE NOWAIT (exclusive, fails immediately)
// - SKIP_LOCKED -> SELECT ... FOR UPDATE SKIP LOCKED (exclusive, skips busy rows)
// - SHARED      -> SELECT ... FOR SHARE (multiple readers allowed; writers wait)


class PessimisticRow{
    constructor(id, initialData){
        this.id = id;
        this.data = initialData;
        this.writerLocked = false;
        this.activeReaders=0;
        this.waitQueue=[];
    }

    async acquire(workerName, {mode = 'WAIT'} = {}{
        if(mode == 'SHARED'){
            if (!this.writerLocked){
                this.activeReaders++;
                console.log()
            }
        }
    })
}