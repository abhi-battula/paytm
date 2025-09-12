function AuthButton({text,onClick}){
    return <div className="mt-3 text-center">
        <button onClick={onClick} className="bg-black p-1 pl-8 pr-8 rounded-md text-white">{text}</button>
    </div>
}

export default AuthButton