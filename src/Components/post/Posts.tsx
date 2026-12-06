import { SlLike } from "react-icons/sl";
import type { PostsTyps } from "../Typs/Post.Typs";
import { FaRegArrowAltCircleRight, FaRegComments } from "react-icons/fa";
import { IoMdShareAlt } from "react-icons/io";
import Comment from "../comment/Comment";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Loading from "../loder/Loading";
import type { CommentType } from "../Typs/Comment.Type";
import CommentCreation from "../commentCreation/CommentCreation";
import { HiDotsVertical } from "react-icons/hi";
import { MdModeEdit } from "react-icons/md";
import { FaTrash } from "react-icons/fa";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import { ImSpinner } from "react-icons/im";
import Swal from "sweetalert2";
import UpdatePost from "../updatePost/UpdatePost";
import { AiFillLike } from "react-icons/ai";
import { BiRepost } from "react-icons/bi";

export default function Posts({
  post,
  isPostDetails = false,
}: {
  post: PostsTyps;
  isPostDetails: boolean;
}) {
  const [isOpen, setisOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [comment, setComment] = useState(false)

  const {
    body,
    createdAt,
    image,
    likes,
    likesCount,
    commentsCount,
    sharesCount,
    topComment,
    user,
    _id,
    sharedPost,
    isShare,
  } = post;

  const { userId } = useContext(AuthContext);
  const profileLink =
    userId === user._id ? "/profile" : `/userprofile/${post.user._id}`;
  const query = useQueryClient();
  const navegate = useNavigate();
  const isLiked = likes?.includes(userId);
  const [isShared, setIsShared] = useState(isShare);

  // ==========likes============

  function likePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${_id}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: handleLike, isPending:pendingLike } = useMutation({
    mutationFn: likePost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
    },
  });

  // ==========comments============

  function getAllComments() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${_id}/comments?page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["getAllComments"],
    queryFn: getAllComments,
    enabled: isPostDetails,
  });

  // ========sharePost=============

  function sharePost() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${_id}/share`,
      { body: "Sharing this post" },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: handleShare } = useMutation({
    mutationFn: sharePost,
    onSuccess: (res) => {
      setIsShared(true);
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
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

  // =========deletepost===========

  function handleDeletePost() {
    return axios.delete(`https://route-posts.routemisr.com/posts/${_id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  const { isPending, mutate } = useMutation({
    mutationFn: handleDeletePost,
    onSuccess: (res) => {
      // console.log()
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
      if (isPostDetails) {
        navegate("/");
      }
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

  const allComments = data?.data.data.comments;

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
      <div className="md:w-[60%] mx-auto mb-3 p-3 bg-blue-50 rounded-lg">
        <div className="flex items-center justify-between">
          <Link to={profileLink}>
            <div className="flex items-center gap-2">
              <img
                src={user.photo}
                className="w-9 h-9 border-2 border-white rounded-4xl"
                alt=""
              />
              <div>
                <p className=" font-bold">{post.user.name}</p>
                <p className=" text-sm text-slate-500">
                  {new Date(createdAt).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                    hour12: true,
                  })}
                </p>
              </div>
            </div>
          </Link>
          <div className=" relative">
            {userId === user._id && (
              <div
                onClick={() => setisOpen(!isOpen)}
                className="hover:bg-slate-300 cursor-pointer transition-all p-1.5 rounded-lg"
              >
                <HiDotsVertical className="size-5 text-blue-800" />
              </div>
            )}

            {isOpen && (
              <div className="bg-white px-1 py-1 rounded-lg shadow-2xl border border-slate-300 absolute top-full right-0">
                <ul className="flex-col flex gap-1 text-sm cursor-pointer">
                  <li className=" bg-slate-50 hover:bg-slate-300 px-3  rounded-sm">
                    <button
                      onClick={() => {
                        setIsEditing(true);
                        setisOpen(false);
                      }}
                      className="flex gap-1 items-center justify-center"
                    >
                      Edit <MdModeEdit className="text-blue-700 size-4" />
                    </button>
                  </li>

                  <li>
                    <button
                      disabled={isPending}
                      onClick={() => mutate()}
                      className="disabled:bg-slate-300 disabled:cursor-not-allowed w-full flex gap-1 items-center bg-slate-50 hover:bg-slate-300 px-3 justify-center rounded-sm"
                    >
                      {isPending ? (
                        <>
                          <ImSpinner className=" animate-spin" />
                        </>
                      ) : (
                        <>
                          Delete <FaTrash className="text-red-500" />
                        </>
                      )}
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className=" p-4">
          {isEditing ? (
            <UpdatePost post={post} onClose={() => setIsEditing(false)} />
          ) : (
            body && <p className="mb-1">{body}</p>
          )}
          {image && <img src={image} className="mx-auto rounded-lg" alt="" />}
        </div>

        {sharedPost && (
          <div className="border border-slate-300 rounded-2xl py-3 px-5 mb-2 bg-slate-50">
            <div className="flex items-center gap-2 mb-2">
              <img
                src={sharedPost.user?.photo}
                alt=""
                className="w-8 h-8 rounded-full"
              />
              <p className="font-bold">{sharedPost.user?.name}</p>
            </div>
            <p>{sharedPost.body}</p>
            {sharedPost.image && (
              <img
                src={sharedPost.image}
                alt=""
                className="w-full rounded-xl mt-2"
              />
            )}
          </div>
        )}

        <div className="flex justify-between px-3">
          <div className="">
           <Link to={`/allLikes/${_id}`}>
              <p className=" bg-blue-600 gap-0.5 w-6 text-[9px] font-bold text-white flex justify-center items-center rounded-full">
                <SlLike /> {likesCount}
              </p>
            </Link>
          </div>
        <div className="flex items-center gap-1">
          <Link to={`/postdetails/${_id}`}>
          <p className="bg-slate-200 text-[10px] px-1 rounded-2xl">comments <span className="">{commentsCount}</span></p>
          </Link>

          <p className="bg-slate-200 text-[10px] px-1 rounded-2xl">share <span className="">{sharesCount}</span></p>
          <Link to={`/postdetails/${_id}`}>
          <p className=" text-[10px] flex items-center gap-1 bg-blue-200 rounded-2xl px-2 text-blue-600">View details <span><FaRegArrowAltCircleRight /></span></p>
          </Link>
        </div>
        </div>
        

        <div className="flex justify-evenly items-center border-t border-slate-200 pt-1">
          <button
            disabled={pendingLike}
            onClick={() => handleLike()}
            className="font-bold text-sm cursor-pointer disabled:cursor-not-allowed hover:bg-blue-100 py-0.5 px-3 rounded-sm flex gap-1 items-center"
          >
            {isLiked ? (<>
            <span className="text-blue-600">like </span> <AiFillLike className="text-blue-600 size-4" />
            </>
            ) : (
             <>like <SlLike /></> 
            )}{" "}
          </button>
            
            <button
            onClick={()=> setComment(!comment)}
            className="font-bold text-sm cursor-pointer hover:bg-blue-100 py-0.5 px-3 rounded-sm flex gap-1 items-center">
              <span>Comment</span>  <FaRegComments /> 
            </button>
            
          <button
            disabled={isShared}
            onClick={() => {
              handleShare();
              setIsShared(true);
            }}
            className="font-bold  disabled:cursor-not-allowed text-sm cursor-pointer hover:bg-blue-100 py-0.5 px-3 rounded-sm flex gap-1 items-center"
          >
            {isShared ? (<>
            shared  <BiRepost className="size-4" />
            </>
            ) : (
              <>
              share  <IoMdShareAlt className="size-4" /> 
              </>
            )}
          </button>
        </div>

        {topComment && <Comment post={post} comment={topComment} />}

        {isPostDetails &&
          allComments &&
          allComments.map((comment: CommentType) => (
            <Comment key={comment._id} post={post} comment={comment} />
          ))}

        {comment && <>
        <CommentCreation
          postId={_id}
          queryKey={isPostDetails ? ["getAllComments"] : ["getAllPosts"]}
        />
        </>}
      </div>
    </>
  );
}
