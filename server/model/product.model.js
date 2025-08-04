const { Schema, model } = require("mongoose");
const common = require("./common");

const productSchema = new Schema({
    b_name : common,
    b_price :{
        ...common,
        type : Number
    },
    b_category : common
})

exports.Product = model('product',productSchema)