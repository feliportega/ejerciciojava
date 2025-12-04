import Hola from "../src/Hola"
import Saludo from "../src/Saludo"
import Mensaje from "../src/Mensaje"
import './App.css'
import Navbar from "../src/Navbar"
import { BrowserRouter,Routes,Route } from "react-router-dom"

function App() {
  
  return (
   <div>
    <BrowserRouter>
    <Navbar></Navbar>
    <Routes>
      <Route path="/hola" element={<Hola></Hola>} ></Route>
      <Route path="/saludo" element={<Saludo>..</Saludo>}></Route>
      <Route path="/msj" element={<Mensaje></Mensaje>}></Route>
    </Routes>
    </BrowserRouter>
   </div>
  )
}

export default App
