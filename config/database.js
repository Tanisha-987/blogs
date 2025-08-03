const mongoose = require("mongoose")
require('dotenv').config()

const db = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("connected to db successfully....");
        
    } catch (error) {
        console.log("Doesn't connected to DB",error);
        
    }
}

module.exports = db