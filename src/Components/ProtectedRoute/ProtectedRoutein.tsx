import { Navigate } from "react-router-dom"




export default function ProtectedRoutein({children}:{children:React.ReactNode}) {

    if(!localStorage.getItem("userToken")){
        return <Navigate to={"/login"}/>
    }else{
        return <>{children}</>
    }

}
