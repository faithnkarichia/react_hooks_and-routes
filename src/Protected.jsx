import { useContext, useEffect } from "react"
import { UserContext } from "./UserContext"
import { useNavigate } from "react-router-dom"

export default function ProtectedRoute({children}){
    const {user} = useContext(UserContext)
    const navigate = useNavigate()

    useEffect(() => {
        if (!user || !user.name){
            navigate("/")
        }
    }, [user, navigate])
    if(!user){
        return <div>Loading.....</div>
    }
    
    return children  
}