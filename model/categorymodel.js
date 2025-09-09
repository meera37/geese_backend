const mongoose = require('mongoose')

const categorySchema = new mongoose.Schema({
    category:{
       name:{type:[],required:true},
    }
})

const categories = mongoose.model("Category",categorySchema)
module.exports = categories