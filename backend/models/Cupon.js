const mongoose=require('mongoose')
const User=require('./User')

const cuponSchema=new mongoose.Schema({
    code:{
        type:String,
        required:true,
        unique:true,
        trim: true,
        uppercase: true
    },
    discount: {
        type:Number, 
        required: true,
        min: 1,
        max:100
    },
    expiry: {type:Date, required: true},
    
})
module.exports=mongoose.model('cupons', cuponSchema)
