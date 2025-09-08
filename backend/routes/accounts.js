const express = require("express")
const router = express.Router();
const {Account} = require("../db")
const {authMiddleware} = require("../middleware")
router.get("/balance",authMiddleware,async(req,res) => {
    const {userId} = req;
    const data = await Account.findOne({userId});
    const balance = data.balance
    return res.status(200).json({balance});
})

router.post("/transfer",authMiddleware, async(req,res)=>{
    const {userId} = req;
    const{to,amount} = req.body;
    const fromAccount = await Account.findOne({userId});
    if(fromAccount.balance < amount){
        return res.status(400).json({msg:"insuffient fund"});
    } 

    // const tesst = await Account.findByIdAndUpdate(fromAccount._id,{balance : fromAccount.balance-amount});
    await Account.updateOne({userId},{$inc:{balance:-amount}})
    // console.log("test variable , check whether balence is decremented or not",tesst);
    
    // const toAccount = await Account.findOne({userId:to})
    await Account.updateOne({userId:to},{$inc:{balance:amount}});
    return res.status(200).json({msg:"amount transfered successfully"})
})

module.exports = router;