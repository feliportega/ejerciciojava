
import Navbar from "./Navbar"
import { useNavigate } from "react-router-dom"

function Hola(){
    const navigate = useNavigate()
    function llevar(){
        navigate('/msj')
    }
    return <div>
        
        <h1>Este es el componente Hola</h1>
        <button onClick={llevar}>Click Mensaje</button>
        </div>
}
export default Hola