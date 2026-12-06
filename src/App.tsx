import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./Layout/Layout"
import Home from "./Pages/Home/Home"
import Login from "./Pages/Login/Login"
import Profile from "./Pages/Profile/Profile"
import Register from "./Pages/Register/Register"
import Notfound from "./Pages/Notfound/Notfound"
import AuthContextProvider from "./context/AuthContext"
import ProtectedRoutein from "./Components/ProtectedRoute/ProtectedRoutein"
import ProtectedRouteout from "./Components/ProtectedRoute/ProtectedRouteout"
import {QueryClientProvider, QueryClient } from"@tanstack/react-query"
import PostDetails from "./Pages/postDetails/PostDetails"
import {useNetworkState} from "react-use"
import Offline from "./Components/offline/Offline"
import Like from "./Components/Like/Like"
import UserProfile from "./Components/userProfile/ProfileUser"
import ChangePassword from "./Pages/changePassword/ChangePassword"
import Notifications from "./Components/Notifications/Notifications"


const query = new QueryClient()

const router = createBrowserRouter([
  {path:"", element:<Layout/>, children:[
    {index:true, element:  <ProtectedRoutein> <Home/> </ProtectedRoutein> },
    {path:'home', element: <ProtectedRoutein> <Home/> </ProtectedRoutein> },
    {path:"postdetails/:id", element:   <ProtectedRoutein> <PostDetails/> </ProtectedRoutein> },
    {path:"allLikes/:id", element:   <ProtectedRoutein> <Like/> </ProtectedRoutein> },
    {path:"profile", element:   <ProtectedRoutein> <Profile/> </ProtectedRoutein> },
    {path:"userprofile/:id", element:   <ProtectedRoutein> <UserProfile/> </ProtectedRoutein> },
    {path:"changePassword", element:   <ProtectedRoutein> <ChangePassword/> </ProtectedRoutein> },
    {path:"notifications", element:   <ProtectedRoutein> <Notifications/> </ProtectedRoutein> },
    {path:"login", element:     <ProtectedRouteout> <Login/>  </ProtectedRouteout> },
    {path:"register", element:  <ProtectedRouteout> <Register/> </ProtectedRouteout> },
    {path:"*", element:<Notfound/>},
  ]}
])



export default function App() {

  const {online} = useNetworkState() 

  return (
    <>
    {!online && <Offline/>}

    <QueryClientProvider client={query}>
      <AuthContextProvider>
        <RouterProvider router={router}/>
      </AuthContextProvider>
    </QueryClientProvider>
    </>
  )
}
