const mongoose = require('mongoose')
const Category = require('./categorymodel')

const servicesSchema = new mongoose.Schema({
    services:{
        name:{
        type:String,
        required:true,
    }},
    category:{
        type:mongoose.Schema.Types.ObjectId,
        ref:Category,
        required:true,
    }
})

const services = mongoose.model('services',servicesSchema)
module.exports = services