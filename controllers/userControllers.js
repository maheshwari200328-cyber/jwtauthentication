const express=require('express')
const User = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


exports.register = async (req, res) => {
    try {
        const hashed = await bcrypt.hash(req.body.password, 10);
        const user = new User({ ...req.body, password: hashed })

        await user.save();
        res.json({ message: 'Register Succussfully!' });
    }
    catch (error) {
        res.status(500).json({ err: error.message })

    }
}
exports.login=async(req,res)=>{

        const user=await User.findOne({email:req.body.email})
        if(!user){
            res.status(200).json({message:'user not found'})
        }
        const valid=await bcrypt.compare(req.body.password,user.password)
        if(!valid){
            res.status(200).json({message:'Invalid Password'})
        }
const token=jwt.sign({id:user._id,email:user.email},process.env.JWT);
res.status(500).json({message:"Login Successfully",token})
  
}