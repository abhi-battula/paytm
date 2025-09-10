function AuthNote({note,navigateTo}){
    return(
        <div className="mt-2 text-center text-sm">{note} <span className="underline cursor-pointer hover:text-blue-900">{navigateTo}</span></div>
    )
}

export default AuthNote;