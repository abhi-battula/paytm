const express = require('express');
const zod = require('zod');
const {User,Account} = require("../db")
const jwt = require("jsonwebtoken")
const {JWT_SECRET} = require("../config")
const {authMiddleware} = require("../middleware");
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
    Account.create({
        userId,
        balance:Math.floor(Math.random()*10000)+1
    })
    return res.status(200).json({
        msg:"user crearted successfully",
        token:token
    })
})

router.post("/signin",async(req,res)=>{
    console.log("inside signin router");
    const signinRes = signinBody.safeParse(req.body);
    //   const { success } = signinBody.safeParse(req.body) // now instead of getting the entire object , we can simply get the success key with the help of object destructuring.
    console.log("signinRes",signinRes);
    
    if(!signinRes.success){
        return res.status(411).json({msg:"input validations are failed"})
    }
    const existingUser =await User.findOne({username:req.body.username});

    // const user = await User.findOne({
    //     username: req.body.username,
    //     password: req.body.password
    // }); // instead of sending only username , we can also send the pwd also . so that pwd verification will also be done.

    console.log("existingUser",existingUser);
    
    if(!existingUser){
        return res.status(411).json({msg:"no username exists , please register"})
    }
    if(existingUser.password!==req.body.password){
        return res.status(411).json({msg:"your password is wrong , please try again"})
    }
    const userId = existingUser._id;
     const token = jwt.sign({userId},JWT_SECRET);
    //const token = jwt.sign({userId: existingUser._id}, JWT_SECRET); // better solution : when the ui decode the token then just they will se an id  , so to make them understand it as a userId we should make it in key value pair and then generate the token
    return res.status(200).json({msg:"loggein successfully",token})
})

router.put("/",authMiddleware,async(req,res)=>{
    const {userId,username,password,firstName,lastName} = req.body;
    const existingUser = await User.findOne({_id:userId})

    await User.findByIdAndUpdate(userId,{username:username||existingUser.username, password:password||existingUser.password, firstName:firstName||existingUser.firstName, lastName:lastName||existingUser.lastName}, {new:true},(err,updatedUser)=>{
        if(err){
            return res.status(500).json({msg:"error in updating the user"})
        }
        return res.status(200).json({msg:"user updated successfully",user:updatedUser})
        // new: true option makes it return the updated document.
        // Without it, it returns the original document before the update.
    })





//     const updateBody = zod.object({
// 	password: zod.string().optional(),
//     firstName: zod.string().optional(),
//     lastName: zod.string().optional(),
// })

// router.put("/", authMiddleware, async (req, res) => {
//     const { success } = updateBody.safeParse(req.body)
//     if (!success) {
//         res.status(411).json({
//             message: "Error while updating information"
//         })
//     }

// 		await User.updateOne({ _id: req.userId }, req.body);
	
//     res.json({
//         message: "Updated successfully"
//     })
})

router.get("/bulk",authMiddleware,async (req,res)=>{
    console.log("inside get bulk api and req is -->",req.body);
    
    const name = req.query.filter;
    console.log("name", name);
    
    const users = await User.find({
        $or:[
            {
                firstName:{"$regex":name,}
            },
            {
                lastName:{"$regex":name, "$options": 'i'}
            }
        ]
    })
    console.log("users-->",users);
    

    res.status(200).json({
        users:users.map(user=>({
            username:user.username,
            firstName:user.firstName,
            lastName:user.lastName,
            userId:user._id
        }))
    })

})

module.exports = router;