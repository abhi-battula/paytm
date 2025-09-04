const mongoose= require("mongoose");// you can also directly inport the model , schema values so that we can directly use schema , model instead of mongoose.model , mongoose.schema

mongoose.connect("mongodb+srv://abhinavgoudbattula:Abhidb%401234@cluster0.pvsf8s1.mongodb.net/paytm")
const userSchema = mongoose.Schema({
    username:{
        type: String,
        required:true,
        unique:true,
        lowercase:true,
        minLength:3
    },
    password:{
        type:String,
        required:true,
        minLength:8
    },
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String
    }
});

const User = mongoose.model("User",userSchema);

//----------
const accountSchema = mongoose.Schema({
    userId:{
        required:true,
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'// we need to mention the collection or table name, its like foreign key
    },
    balance:{
        required:true,
        type:Number
    }
})

const Account = mongoose.model("Account",accountSchema)

module.exports = {
    User,
    Account
}