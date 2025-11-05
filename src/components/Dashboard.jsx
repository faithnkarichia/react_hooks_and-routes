import { useContext } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../UserContext"
export default function Dashboard(){
    const navigate=useNavigate()
    const {user,setUser}=useContext(UserContext)
     const handleLogout=()=>{
        setUser(null)
        navigate("/")
        
    }

    return(
        <>
        <h1>This is the Dashboard its protected</h1>
        <h2>welcome back {user?.name}! </h2>
        <button onClick={handleLogout}>logout</button>
        </>
    )
}