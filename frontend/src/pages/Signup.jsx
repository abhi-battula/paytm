import Heading from "../components/Heading";
import SubHeading from "../components/SubHeading";
import AuthInput from "../components/AuthInput";
import AuthButton from "../components/AuthButton";
import AuthNote from "../components/AuthNote";
function Signup(){

    return(
        // <div className="border-2 w-96 mx-auto my-auto">
        //    <Heading title={"Sign Up"}></Heading>
        // </div>
        <div className="flex items-center justify-center min-h-screen">
            <div className="border-2 w-90 bg-white rounded-md p-4">
                <Heading title={"Sign Up"} />
                <SubHeading title={"Enter your information to create an account"}/>
                <AuthInput lable={"FirstName"} type={"text"} placeHolder={"John"} />
                <AuthInput lable={"LastName"} type={"text"} placeHolder={"Doe"} />
                <AuthInput lable={"Email"} type={"email"} placeHolder={"Johndoe@example.com"} />
                <AuthInput lable={"Password"} type={"password"} />
                <AuthButton text={"Sign Up"}/>
                <AuthNote note={"Already have an account ?"} navigateTo={"Login"}/>
            </div>
        </div>
    );
}

export default Signup;