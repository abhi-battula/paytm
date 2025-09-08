import Signup from "./pages/Signup"
import Signin from "./pages/Signin"
import SendMoney from "./pages/SendMoney"
import Dashboard from "./pages/Dashboard"
import{BrowserRouter,Routes,Route} from "react-router-dom"

function App() {

  return (
    <div>
      <div className="bg-blue-500">Hellow from app</div>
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
