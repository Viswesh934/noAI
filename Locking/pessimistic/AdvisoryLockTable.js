export class AdvisoryLockTable{
    constructor(){
        this.locks=new Map();
    }

    async acquire(key,workerName, {tryOnly = false} = {}){
        if(!this.locks.has(key)){
            this.locks.set(key,[]);
            console.log(`[${workerName}] Acquired advisory lock key=${key}.`);
            return true;
        }

        if (tryOnly){
            console.log(`[${workerName}] Advisory lock key=${key} busy (try-lock returned false).`);
            return false
        }

        console.log(`[${workerName}] Waiting on advisory lock key=${key} ...`);
        await new Promise((resolve) => this.locks.get(key).push(resolve));
        console.log(`[${workerName} Woke up with advisory lock key=${key}.]`)
        return true
    }

    release(key,workerName){
        const queue = this.locks.get(key);
        console.log(`[${workerName}] Released advisory lock key=${key}.`);
        if(queue&&queue.length>0){
            queue.shift()();
        }
        else{
            this.locks.delete(key);
        }
    }
}