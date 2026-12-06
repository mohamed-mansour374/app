import axios from "axios";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import type { LikesType } from "../Typs/Likes.Type";
import { SlLike } from "react-icons/sl";
import Loading from "../loder/Loading";


export default function Like() {
  const { id } = useParams();

  function getAllLikes() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${id}/likes?page=1&limit=20`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["getAllLikes", id],
    queryFn: getAllLikes,
  });

  const allLikes = data?.data.data.likes;
  const total = data?.data.meta.pagination.total??0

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

  return (
    <>
      <div className="w-80 bg-blue-50 rounded-2xl p-2 mx-auto">
        
        {total === 0 ? <>
        <p className="text-center font-bold text-blue-600">No Have Likes Yet</p>
        </>:<>
        
        {allLikes?.map((like: LikesType) => (
         
            <div key={like._id} className="flex gap-2 items-center justify-between my-2 bg-slate-100 p-2 rounded-4xl hover:bg-slate-200 ">
              <div className="flex gap-2 items-center   ">
                <img
                  src={like?.photo}
                  alt=""
                  className="w-10 h-10 rounded-3xl p-0.5 border border-yellow-200"
                />
                <p className=" font-bold">{like?.name}</p>
              </div>
              <SlLike className="text-blue-800" />
            </div>
          
        ))}</>}
        
      </div>
    </>
  );
}
