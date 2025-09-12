import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthNote from "../components/AuthNote";
import { useState } from "react";
import axios from "axios";
function Signup(){
    const [firstName,setFirstName] = useState("");
    const [lastName,setLastName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    return(
        // <div className="border-2 w-96 mx-auto my-auto">
        //    <Heading title={"Sign Up"}></Heading>
        // </div>
        <div className="flex items-center justify-center min-h-screen">
            <div className="border-2 w-90 bg-white rounded-md p-4">
                <Heading title={"Sign Up"} />
                <SubHeading title={"Enter your information to create an account"}/>
                <AuthInput onChangees={e=>{
                    setFirstName(e.target.value)
                }} lable={"FirstName"} type={"text"} placeHolder={"John"} />
                <AuthInput onChangees={e=>{
                    setLastName(e.target.value)
                }} lable={"LastName"} type={"text"} placeHolder={"Doe"} />
                <AuthInput onChangees={e=>{
                    setEmail(e.target.value)
                }} lable={"Email"} type={"email"} placeHolder={"Johndoe@example.com"} />
                <AuthInput onChangees={e=>{
                    setPassword(e.target.value)
                }} lable={"Password"} type={"password"} />
                <AuthButton onClick={ async ()=>{
                    const response = await axios.post("http://localhost:3000/api/v1/user/signup",
                        {firstName,lastName,username:email,password});
                        localStorage.setItem("token",response?.data?.token)
                }} text={"Sign Up"}/>
                <AuthNote note={"Already have an account ?"} navigateTo={"Login"}/>
            </div>
        </div>
    );
}

export default Signup;