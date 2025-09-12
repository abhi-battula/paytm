function AuthInput({lable,placeHolder,type,onChangees}){
    return(
        <div className="p-1 mt-2">
            <div>{lable}</div>
            <input onChange={onChangees} type={type} placeholder={placeHolder} className="border-2 rounded-md p-1 w-full mt-1"/>
        </div>
    )
}

export default AuthInput;