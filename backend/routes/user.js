const express = require('express');
const zod = require('zod');
const {User} = require("../db")
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")
const signupBody = zod.object({
    username:zod.string().email(),
    password: zod.string().min(8),
    firstName: zod.string(),
    lastName: zod.string()
})

const signinBody = zod.object({
    username:zod.string().email(),
    password:zod.string()
})
const router = express.Router();

router.post("/signup",async (req,res)=>{
    console.log("came to signUp router with req as -> ",req.body);
    const signupRes = signupBody.safeParse(req.body);
    console.log("signUP res ",signupRes);
    
    if(!signupRes.success){
        return res.status(411).json({
            msg: "input validatios failed so pls check"
        })
    }

    const existingUser = await User.findOne({username:req.body.username})
    console.log("existing user log: ",existingUser);
    
    if(existingUser){
        return res.status(411).json({msg : "user already exists with this maild id"})
    }

    console.log("about to create the object in collection");
    
    const user =await User.create({
        username:req.body.username,
        password:req.body.password,
        firstName:req.body.firstName,
        lastName:req.body.lastName
    }) // it will create an object in mongoDb and returns the object stored(which have default unique userId)

    console.log("hopefully inserted in db and the user response is : ",user);
    
    const userId = user._id;
    const token = jwt.sign({userId},JWT_SECRET);
    return res.status(200).json({
        msg:"user crearted successfully",
        token:token
    })
})

router.post("/signin",async(req,res)=>{
    console.log("inside signin router");
    const signinRes = signinBody.safeParse(req.body);
    console.log("signinRes",signinRes);
    
    if(!signinRes.success){
        return res.status(411).json({msg:"input validations are failed"})
    }
    const existingUser =await User.findOne({username:req.body.username});
    console.log("existingUser",existingUser);
    
    if(!existingUser){
        return res.status(411).json({msg:"no username exists , please register"})
    }
    if(existingUser.password!==req.body.password){
        return res.status(411).json({msg:"your password is wrong , please try again"})
    }
    const userId = existingUser._id;
    const token = jwt.sign({userId},JWT_SECRET);
    return res.status(200).json({msg:"loggein successfully",token})
})

module.exports = router;