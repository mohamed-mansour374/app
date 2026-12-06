import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import type { SuggestedUser } from "../Typs/Suggestions.Type";
import { Link } from "react-router-dom";
import Loading from "../loder/Loading";
import FollowButton from "../followButton/FollowButton";

export default function Suggestion() {
  function getSuggestion() {
    return axios.get(
      `https://route-posts.routemisr.com/users/suggestions?limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["getSuggestion"],
    queryFn: getSuggestion,
  });

  const allSuggestions: SuggestedUser[] = data?.data.data.suggestions;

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
      return <>
      <h1 className="h-screen w-full flex justify-center items-center text-4xl font-bold text-blue-600">{error.message}</h1>
      </>
    }

  return (
    <>
    {allSuggestions&& <>
    <div className=" mx-auto mb-2 bg-blue-100 p-3 rounded-2xl">
      <h3 className="font-bold mb-2">People you may know</h3>
      <div className="flex gap-3 overflow-x-auto pb-2">
        {allSuggestions?.map((user: SuggestedUser) => (
            <div key={user._id}
              className="min-w-40 bg-white border border-slate-200 rounded-2xl p-3 text-center shrink-0 "
            >
          <Link  to={`/userprofile/${user._id}`} className="font-bold text-sm">
             
              <img
                src={user.photo}
                alt=""
                className="w-16 h-16 rounded-full mx-auto mb-2"
              />
              {user.name}
              
          </Link>
               <div className="">
                <FollowButton userId={user._id}/>
               </div>
            </div>
        ))}
      </div>
    </div>
    </>}
    </>
  );
}
