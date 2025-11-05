import { useNavigate } from "react-router-dom"
export default function Home(){
    const navigate=useNavigate()
    const handleClick=()=>{
        navigate("/login")
    }

    return(
        <>
        <h1>Ths is the Home page</h1>
        <button onClick={handleClick}>Login</button>
        </>
    )
}