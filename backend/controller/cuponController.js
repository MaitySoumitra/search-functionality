const Cupon=require('../models/Cupon')
const Product = require('../models/Product')

exports.createCupon=async(req, res)=>{
    try{
        const {code, discount, expiry}=req.body
        if(!code||!discount||!expiry){
            return res.status(400).json({
                success:false,
                message: "All fields are required"
            })
        }

        const existingCupon=await Cupon.findOne({
            code:code.toUpperCase()
        })
        if(existingCupon){
            return res.status(409).json({
                successe: false,
                message: "cupon already exist"
            })
        }
        const newCupon=await Cupon.create({code, discount, expiry})
       
        return res.status(201).json({
            successe: true,
            message: "cupon created successfully",
            newCupon
        })
    }
    catch(error){
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

exports.getCupon=async(req, res)=>{
    try{
    const cupons=await Cupon.find()

    return res.status(200).json({
        success:true,
        count: cupons.length,
        cupons
    })
}
catch(error){
    return res.status(500).json({
        success: false,
        message: "Internal server error"
    })
}

}
