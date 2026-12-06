import { useParams } from "react-router-dom"
import axios from "axios"
import Loading from "../../Components/loder/Loading";
import { useQuery } from "@tanstack/react-query";
import Posts from "../../Components/post/Posts";





export default function PostDetails() {

  const { id } = useParams();

    function getSinglePost(){
        return axios.get(`https://route-posts.routemisr.com/posts/${id}`,{
            headers:{
                Authorization:`Bearer ${localStorage.getItem("userToken")}`
            }
        })
    }

    const { data, isLoading, isError, error } = useQuery({
        queryKey:["getSinglePost",id],
        queryFn: getSinglePost
      })
    
      const Data = data?.data.data.post;
    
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
    <div className="py-5 bg-slate-900/90 rounded-lg">
      {Data && <Posts  post={Data} isPostDetails={true} />}
    </div>
  )
}
