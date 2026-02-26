const User=require('../model/userModel')
const bcrypt=require('bcrypt')
const jwt =require('jsonwebtoken')


exports.userRegister=async(req,res)=>{
    console.log("inside register");
    
    const {username,password,email}=req.body

    try {
        const existingUser=await User.findOne({email})
    if(existingUser){
        return res.status(401).json("User already exist")
    }else{
        const encryptedPassword=await bcrypt.hash(password,10)
        console.log(encryptedPassword);
        
        const newUser=new User({username,email,password:encryptedPassword})
        await newUser.save()
        res.status(200).json({message:"User register succesfully",newUser})
    }
    } catch (err) {
        res.status(500).json(err)
    }
}

exports.userLogin=async(req,res)=>{
    console.log(req.body)
    const {password,email}=req.body

    try {
        const existingUser=await User.findOne({email})
        console.log(existingUser);
        

        if(!existingUser){
            return res.status(401).json("user not found")
        }
        const userPassword=await bcrypt.compare(password,existingUser.password)
        console.log(userPassword);
        

        if(!userPassword && existingUser.password !== password){
            return res.status(401).json({message:"Incorrect Password"})
        }
        else{
        const token=jwt.sign({userId:existingUser._id},process.env.secretKey)
        console.log(token);

        return res.status(200).json({message:'Login successful',existingUser,token})
        }

       
    } catch (err) {
        return res.status(500).json(err)
    }
}
exports.getAllUsers=async(req,res)=>{
    try {
        const users=await User.find({role:"User"})
        res.status(200).json(users)
    } catch (error) {
        return res.status(500).json(err)
    }
}