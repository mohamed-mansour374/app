import axios from "axios";
import type { PostsTyps } from "../../Components/Typs/Post.Typs";
import Posts from "../../Components/post/Posts";
import Loading from "../../Components/loder/Loading";
import { useQuery } from "@tanstack/react-query";
import CreatePost from "../../Components/createPost/CreatePost";
import {Helmet} from "react-helmet";
import Suggestion from "../../Components/suggestion/Suggestion";

export default function Home() {

  function getAllPosts() {
    return  axios.get(`https://route-posts.routemisr.com/posts?sort=-createdAt`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey:["getAllPosts"],
    queryFn: getAllPosts
  })

  const allPosts = data?.data.data.posts;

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
      <title>Home</title>
    </Helmet>

    <div className="md:w-[60%] mx-auto ">
      <CreatePost/>
    </div>
    <div className="md:w-[60%] mx-auto ">
      <Suggestion/>
    </div>

      {allPosts.map( (post :PostsTyps)=> <Posts post={post} key={post.id} isPostDetails={false}/>  )}
    </>
  );
}
