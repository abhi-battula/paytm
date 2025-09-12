import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthNote from "../components/AuthNote";
import { useState } from "react";
import axios from "axios"

function Signin(){
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("")
    return(
        <div className="flex items-center justify-center min-h-screen">
            <div className="border-2 w-90 bg-white rounded-md p-4">
                <Heading title={"Sign In"}/>
                <SubHeading title={"Enter your credentials to access your account"}/>
                <AuthInput onChangees={e=>{
                    setEmail(e.target.value)
                }} lable={"Email"} type={"email"} placeHolder={"Johndoe@example.com"} />
                <AuthInput onChangees={(e)=>{
                    setPassword(e.target.value)
                }} lable={"Password"} type={"password"} />
                <AuthButton onClick={
                    async ()=>{
                        const response =await axios.post("http://localhost:3000/api/v1/user/signin",{
                            username:email,
                            password
                        })
                        localStorage.setItem("token",response.data.token);
                    }
                } text={"Sign In"}/>
                <AuthNote note={"Don't have an account ?"} navigateTo={"Sign Up"}/>
            </div>
        </div>
    );
}

export default Signin;