const { default: mongoose } = require("mongoose")

const dbConfig = ()=>{
    mongoose.connect('mongodb://localhost:27017/bookStore')
    .then(()=>console.log("db connected👍"))
    .catch((err)=>console.log(err))
}

module.exports = dbConfig