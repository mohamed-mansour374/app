import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar/Navbar";
import {ToastContainer} from "react-toastify"
import "react-toastify/ReactToastify.css"

export default function Layout() {
  return (
    <>
      <Navbar />

      <div className="container sm:w-[90%] min-h-[calc(100vh-64px)] mx-auto pt-14 ">
        <Outlet />
      </div>

      <ToastContainer/>

    </>
  );
}
