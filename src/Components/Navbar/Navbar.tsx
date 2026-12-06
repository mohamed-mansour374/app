import { useContext, useState } from "react";
import { FaBars } from "react-icons/fa";
import { IoMdClose, IoMdNotifications } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";


export default function Navbar() {

  const {userData} = useContext(AuthContext)
  const [isOpen, setIsOpen] = useState(false)
  const { userLogin, setUserLogin }  = useContext(AuthContext);
  const  navigate  =  useNavigate()

  function logOut(){
    localStorage.removeItem("userToken");
    setUserLogin(null);
    navigate("/login");
  }

  
    function getUnreadCount() {
      return axios.get(
        `https://route-posts.routemisr.com/notifications/unread-count`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("userToken")}`,
          },
        },
      );
    }
  
    const {data:dataUnread} = useQuery({
      queryFn:getUnreadCount,
      queryKey:["getUnreadCount"]
    })
  
    const unread = dataUnread?.data.data.unreadCount;


  return (
    <nav className="fixed z-50 right-0 left-0 top-0 shadow-blue-100 shadow-2xs bg-blue-50">
      <div className=" md:w-[90%] mx-auto  text-blue-600  px-1 py-1">
        <div className="flex justify-between items-center">
          <div className=" px-2 py-1  rounded-2xl bg-blue-100 hover:bg-blue-200">
              <div className="flex items-center gap-2  justify-center">
                <Link to={"/profile"}>
                <img
                  src={userData?.photo}
                  className="w-9 h-9 border-2 border-white rounded-4xl"
                  alt=""
                />
                </Link>
                <Link className="flex items-center relative" to={"/notifications"}>
                <IoMdNotifications className="size-5" />
                <span className="text-[10px] font-bold text-red-500 absolute -top-1 right-0"> {unread} </span>
                </Link>
              </div>
             
            </div>
          <div>
            {/* ----full screen---- */}

            <ul className=" hidden md:flex items-center gap-3">
              {userLogin? <>
              <li className=" px-3 py-2 rounded-md hover:text-indigo-600 hover:bg-gray-200"><Link to={"/home"}>Home</Link></li>
              <li className=" px-3 py-2 rounded-md hover:text-indigo-600 hover:bg-gray-200"><Link to={"/profile"}>Profile</Link></li>
              <button 
                  onClick={logOut}
                  className=" bg-blue-600 cursor-pointer text-white px-3 py-2 w-full rounded-md hover:bg-blue-700">
                    Logout
                  </button>
              </>:<>
              <li className=" px-3 py-2 rounded-md hover:text-indigo-600 hover:bg-gray-200"><Link to={"/register"}>Register</Link></li>
              <li className=" bg-blue-600  text-white px-3 py-2 rounded-md hover:bg-blue-700"><Link to={"/login"}>Login</Link></li>
              </>}
              
              
              
            </ul>

              {/* --------button--------- */}

            <div className=" md:hidden flex items-center gap-3">
              <button
               onClick={()=> setIsOpen(!isOpen)} 
               className=" inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-indigo-600
               hover:bg-gray-100 focus:outline-none"
              aria-expanded={isOpen}  >

                {!isOpen? <FaBars/> : <IoMdClose/>}
              </button>
            </div>            
          </div>
        </div>

          {/* ---------Mobile-------- */}

              <div className={`md:hidden ${isOpen? "block":"hidden"}`}>
                <ul className="px-2 pt-3 pb-2">
                  {userLogin?<>
                  <li><Link className=" block px-3 py-2 rounded-md hover:text-indigo-600 hover:bg-gray-300" to={"/profile"}>Profile</Link></li>
                  <li><Link className=" block px-3 py-2 rounded-md hover:text-indigo-600 hover:bg-gray-300" to={"/home"}>Home</Link></li>
                  <button 
                  onClick={logOut}
                  className=" bg-blue-600 cursor-pointer text-white px-3 py-2 w-full rounded-md hover:bg-blue-700">
                    Logout
                  </button>
                  </>:<>
                  <li><Link className=" block px-3 py-2 rounded-md hover:text-indigo-600 hover:bg-gray-300" to={"/register"}>Register</Link></li>
                  <li className=" bg-blue-600  text-white px-3 py-2 rounded-md text-center"><Link to={"/login"}>Login</Link></li>
                  </>}
                </ul>
              </div>
      </div>
    </nav>
  )
}
