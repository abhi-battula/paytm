export const SendMoneyComponent = ()=>{
    return(
        <div className="border-2 bg-white p-4 w-96">
            <div>
                <div className="text-center text-3xl font-bold pt-2 pb-12">Send Money</div>
                <div>
                    <span className="p-3 pl-4 pr-4 border-solid border-2 border-green-500 rounded-full text-white bg-green-500 ">A</span>
                    <span className="text-2xl font-bold pl-5">Friend's Name</span>
                </div>
                <div className="mt-3 font-bold">Amount (in Rs)</div>
                <input type="number" placeholder="Enter amount" className="w-full border-2 rounded-md p-2 mt-2"/>
                <div className="border-2 border-green-500 text-center p-2 mt-2 rounded-xl bg-green-500 text-white">Initiate Transfer</div>
            </div>
        </div>
    )
}