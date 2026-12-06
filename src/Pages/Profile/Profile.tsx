import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet";
import type { ProfileType } from "../../Components/Typs/Profile.Type";
import Loading from "../../Components/loder/Loading";
import Posts from "../../Components/post/Posts";
import CreatePost from "../../Components/createPost/CreatePost";
import type { PostsTyps } from "../../Components/Typs/Post.Typs";
import { BiSolidImageAdd } from "react-icons/bi";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { MdOutlineChangeCircle } from "react-icons/md";

export default function Profile() {
  const query = useQueryClient();

  function getMyProfile() {
    return axios.get(`https://route-posts.routemisr.com/users/profile-data`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ["getMyProfile"],
    queryFn: getMyProfile,
  });

  const user: ProfileType = data?.data.data.user;

  function getMyPosts() {
    return axios.get(
      `https://route-posts.routemisr.com/users/${user._id}/posts`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data: userPosts } = useQuery({
    queryKey: ["getMyPosts"],
    queryFn: getMyPosts,
    enabled: !isLoading && !isError && !!data,
  });

  const userAllPosts = userPosts?.data.data.posts;

  function createImg(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("photo", file);
    mutate(formData);
  }

  function handleUploadImg(formData: FormData) {
    return axios.put(
      `https://route-posts.routemisr.com/users/upload-photo`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate } = useMutation({
    mutationFn: handleUploadImg,
    onSuccess: (res) => {
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      query.invalidateQueries({ queryKey: ["getMyProfile"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
    },
    onError: (err) => {
      Swal.fire({
        position: "center",
        icon: "error",
        title: err.message,
        showConfirmButton: false,
        timer: 1500,
      });
    },
  });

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
          Error 404
        </h1>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>Profile</title>
      </Helmet>
      {user && (
        <>
          <div className="">
            <div className="flex flex-wrap justify-center lg:justify-between md:w-[60%] mx-auto mb-3 bg-blue-100  py-3 px-6 rounded-4xl">
              <div className="">
                <div className="w-75  ">
                  <div className=" relative">
                    <img
                      src={user?.photo}
                      alt=""
                      className="w-22.5 h-22.5 mx-auto rounded-full border border-blue-500 "
                    />
                    <ul>
                      <li>
                          <label htmlFor="addImg">
                            <input
                              type="file"
                              hidden
                              id="addImg"
                              onChange={createImg}
                            />
                            <BiSolidImageAdd className=" p-0.5 hover:bg-slate-400 hover:text-blue-900 rounded-lg transition-all cursor-pointer absolute bottom-0 right-[35%] size-7 text-blue-700" />
                          </label>
                      </li>
                    </ul>
                  </div>
                  <p className="text-center font-bold">{user?.name}</p>
                  <div className="flex gap-2 justify-center items-center mt-1.5">
                    <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                      <span className="font-bold">Followers : </span>{" "}
                      {user?.followersCount}
                    </p>
                    <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                      <span className="font-bold">Following : </span>{" "}
                      {user?.followingCount}
                    </p>
                  </div>
                </div>
              </div>
              <div className="w-68 mx-auto md:mx-0">
                    <div className="w-45 mx-auto">
                      <Link to={"/changePassword"}>
                    <p className="p-0.5 mb-1.5 rounded-2xl text-blue-600 bg-slate-300 hover:bg-slate-400 hover:text-blue-700 transition-all flex items-center gap-2 justify-center"><MdOutlineChangeCircle /> <span>change password</span></p>
                    </Link>
                    </div>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">User Name :</span>{" "}
                  {user?.username}
                </p>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">Email : </span> {user?.email}
                </p>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">BirthDay : </span>{" "}
                  {user?.dateOfBirth.split("T")[0]}
                </p>
                <p className="p-2 mb-1.5 rounded-2xl bg-slate-300">
                  <span className="font-bold">Gender : </span> {user?.gender}
                </p>
              </div>
            </div>
            <div className="md:w-[60%] mx-auto">
              <CreatePost />
            </div>
            <div className="my-3">
              {userAllPosts?.map((myPost: PostsTyps) => (
                <Posts key={myPost._id} post={myPost} isPostDetails={false} />
              ))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
