const db = new Map()

db.set("user:1", {
    id: 1,
    name: "john"
});


export async function getFromDb(key) {
    console.log("Database Read", key)
    return db.get(key) ?? null
}

export async function writeToDB(key, value){
    console.log("Data base write", key)
    db.set(key,value)
}








