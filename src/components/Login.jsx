import { useContext,useState } from "react"
import { UserContext } from "../UserContext"
import { useNavigate } from "react-router-dom"
export default function Login(){
    const navigate=useNavigate()
    const{user,setUser}=useContext(UserContext)
    // const [loggin, setLogin]=useState(false)
    const handleLogin=()=>{
setUser({
    name:"Faith"
})
// setLogin(true)

navigate("/dashboard")
    }
    console.log(user)
   



    return(
        <>
        <h1>This is the login page</h1>
        <button onClick={handleLogin}>login</button>
       
            
     
        

        </>
    )
}