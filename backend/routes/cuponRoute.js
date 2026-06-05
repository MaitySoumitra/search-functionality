const express=require('express')
const { getCupon, createCupon } = require('../controller/cuponController')

const router=express.Router()

router.post('/', createCupon)
router.get('/', getCupon)
module.exports=router