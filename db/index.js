const { MongoClient } = require("mongodb");

const URL = 'mongodb://localhost:27017/users'


let myDb;
module.exports = {
    connectDB: (cb) => {
        MongoClient.connect(URL)
            .then((client) => {
                myDb = client.db()
                cb()
            })
    },
    getDb: () => myDb
}