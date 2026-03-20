const mongoose = require('mongoose')

const ProductSchema = mongoose.Schema({
    name:String,
    descripition:String,
    price:Number,
    category:String,
    specs:Object
},{
    type:String, index: true
})


module.exports = mongoose.model('Product',ProductSchema)