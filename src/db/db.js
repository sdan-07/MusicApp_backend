const mongoose = require('mongoose')

const connect_db = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to DB");
    }catch(err){
        console.error(err)
    }
}

module.exports = connect_db