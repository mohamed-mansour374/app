import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useParams } from "react-router-dom";
import type { UserProfileType } from "../Typs/UserProfile.Type";
import { Helmet } from "react-helmet";
import Loading from "../loder/Loading";
import Posts from "../post/Posts";
import type { PostsTyps } from "../Typs/Post.Typs";
import FollowButton from "../followButton/FollowButton";

export default function ProfileUser() {
  const { id } = useParams();

  function getUserProfile() {
    return axios.get(`https://route-posts.routemisr.com/users/${id}/profile`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data, isLoading, isError,error } = useQuery({
    queryKey: ["getUserProfile", id],
    queryFn: getUserProfile,
  });
  const userProfile: UserProfileType = data?.data.data.user;

  function getUserPosts(){
    return axios.get(`https://route-posts.routemisr.com/users/${id}/posts`,{
      headers:{
        Authorization: `Bearer ${localStorage.getItem("userToken")}`
      }
    })
  }

    const {data:userPosts} = useQuery({
    queryKey:["getUserPosts",id],
    queryFn:getUserPosts,
    enabled: !isLoading && !isError && !!data
  })

  const userAllPosts:PostsTyps[] = userPosts?.data.data.posts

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
      <Helmet>
        <title>{userProfile?.name}</title>
      </Helmet>

      {userProfile && (
        <>
          <div className="">
            <div className="flex flex-wrap justify-center lg:justify-between md:w-[60%] mx-auto mb-3 bg-blue-100  py-3 px-6 rounded-4xl">
              <div className="">
                <div className="w-75  ">
                  <img
                    src={userProfile?.photo}
                    alt=""
                    className="w-22.5 h-22.5 mx-auto rounded-full border-2 border-blue-500 "
                  />
                  <p className="text-center font-bold">{userProfile?.name}</p>
                  <FollowButton userId={userProfile._id} 
                  initialFollowing={data?.data.data.isFollowing}
                  />
                  <div className="flex gap-2 justify-center items-center mt-1.5">
                    <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                      <span className="font-bold">Followers : </span>{" "}
                      {userProfile?.followersCount}
                    </p>
                    <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                      <span className="font-bold">Following : </span>{" "}
                      {userProfile?.followingCount}
                    </p>
                    
                  </div>
                </div>
              </div>
              <div className="w-68 mx-auto md:mx-0">
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">User Name :</span>{" "}
                  {userProfile?.username}
                </p>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">Email : </span>{" "}
                  {userProfile?.email}
                </p>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">BirthDay : </span>{" "}
                  {userProfile?.dateOfBirth.split("T")[0]}
                </p>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">Gender : </span>{" "}
                  {userProfile?.gender}
                </p>
              </div>
            </div>
            <div className="my-3">
              {userAllPosts?.map((userPost:PostsTyps)=> <Posts key={userPost._id} post={userPost} isPostDetails={false} />)}
            </div>
          </div>
        </>
      )}
    </>
  );
}
