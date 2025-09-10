import Signup from "./pages/Signup"
import Signin from "./pages/Signin"
import SendMoney from "./pages/SendMoney"
import Dashboard from "./pages/Dashboard"
import{BrowserRouter,Routes,Route} from "react-router-dom"

function App() {

  return (
    <div className="bg-gray-600	min-h-screen">
        <BrowserRouter>
          <Routes>
            <Route path="/signup" element={<Signup></Signup>}></Route>
            <Route path="/signin" element={<Signin></Signin>}></Route>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/send" element={<SendMoney/>}/>
          </Routes>
        </BrowserRouter>
    </div>
  )
}

export default App
