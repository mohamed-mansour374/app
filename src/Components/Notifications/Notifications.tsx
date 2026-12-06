import {  useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import type { AppNotification } from "../Typs/Notifications.Type";
import Loading from "../loder/Loading";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { MdMarkAsUnread } from "react-icons/md";

export default function Notifications() {

  const query = useQueryClient()

  function getNotifications() {
    return axios.get(
      `https://route-posts.routemisr.com/notifications?unread=false&page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getNotifications"],
    queryFn: getNotifications,
  });

  const notfi: AppNotification[] = data?.data.data.notifications;

  // ==============================

  function markNotifi(id:string){
    return axios.patch(`https://route-posts.routemisr.com/notifications/${id}/read`,{},{
      headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
    })
  }

  function markAll(){
    return axios.patch(`https://route-posts.routemisr.com/notifications/read-all`,{},{
      headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
    })
  }

  const { mutate} = useMutation({
    mutationKey:["markAll"],
    mutationFn:markAll,
    onSuccess:(res)=>{
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      query.invalidateQueries({queryKey:["getNotifications"]});
    }
  })

  if (isLoading) {
    return (
      <>
        <div className="h-screen w-full flex justify-center items-center ">
          <Loading />
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <h1 className="h-screen w-full flex justify-center items-center text-4xl font-bold text-blue-600">
          {error.message}
        </h1>
      </>
    );
  }

  function getText(type: string) {
    if (type === "like_post") return "liked your post";
    if (type === "comment_post") return "commented your post";
    if (type === "share_post") return "shared your post";
    return "interaction";
  }

  return (
    <div>
          <button onClick={()=>mutate() } >
            <MdMarkAsUnread className=" bg-blue-500 text-white cursor-pointer size-6 rounded-2xl w-10" />
          </button>
      {notfi.map((notification) => (
        <div
          key={notification._id}
          className={`my-2 py-2 px-4 rounded-2xl ${notification.isRead ? "bg-red-200" : "bg-blue-100"} shadow-md mx-auto md:w-[60%]`}
        >
          
          <Link to={`/postdetails/${notification.entityId}`} onClick={()=>markNotifi(notification._id) }>
            <div className="flex justify-between items-center">
              <div className="flex gap-2 items-center   ">
                <img
                  src={notification.actor.photo}
                  alt=""
                  className="w-10 h-10 rounded-3xl p-0.5 border border-yellow-200"
                />
                <div className="">
                  <p className=" font-bold">{notification.actor.name}</p>
                  <p className="text-[10px] text-slate-500">
                    {notification.createdAt.split("T")[0]}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-500">
                {getText(notification.type)}
              </p>
            </div>
            <div className="w-[90%] my-1 bg-slate-300 rounded-2xl mx-auto py-1 text-center">
              <p>{notification.entity.body}</p>
            </div>
          </Link>
         
        </div>
      ))}
    </div>
  );
}
