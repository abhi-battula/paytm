const mongoose= require("mongoose");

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

module.exports = {
    User
}