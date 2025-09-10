import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthNote from "../components/AuthNote";

function Signin(){

    return(
        <div className="flex items-center justify-center min-h-screen">
            <div className="border-2 w-90 bg-white rounded-md p-4">
                <Heading title={"Sign In"}/>
                <SubHeading title={"Enter your credentials to access your account"}/>
                <AuthInput lable={"Email"} type={"email"} placeHolder={"Johndoe@example.com"} />
                <AuthInput lable={"Password"} type={"password"} />
                <AuthButton text={"Sign In"}/>
                <AuthNote note={"Don't have an account ?"} navigateTo={"Sign Up"}/>
            </div>
        </div>
    );
}

export default Signin;