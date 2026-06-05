const User = require("../models/User");

exports.creteUser=async(req, res)=>{
    try{
        const {name, email, password}=req.body
        const existingUser=await User.find({email})
        if(existingUser){
            return res.status(409).json({
                message: "user allready exist"
            })
        }
        const user=await new User({
            name:name,
            email:email,
            password: password
        }).save()
        return res.status(201).json({
            success:true,
            message: "User created successfully",
            user
        })
    }
    catch(error){
        return res.status(500).json({
            success:false,
            error: error.message
        })
    }
}