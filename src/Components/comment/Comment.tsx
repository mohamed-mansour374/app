import { ImSpinner } from "react-icons/im";
import type { CommentType } from "../Typs/Comment.Type";
import { FaTrash } from "react-icons/fa";
import { MdModeEdit } from "react-icons/md";
import { HiDotsVertical } from "react-icons/hi";
import { useContext, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import type { PostsTyps } from "../Typs/Post.Typs";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import CommentUpdate from "./CommentUpdate";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import CreateReplayComment from "../CreateReplayComment/CreateReplayComment";
import type { RepliesComment } from "../Typs/Replies.Type";
import Loading from "../loder/Loading";


export default function Comment({
  comment,
  post,
}: {
  comment: CommentType;
  post: PostsTyps;
}) {
  const { userId } = useContext(AuthContext);

  const { _id } = post;
  const { likes } = comment;

  const query = useQueryClient();
  const [isOpen, setisOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isReplay, setisReplay] = useState(false);
  const isLiked = likes?.includes(userId);
  const [showReplies, setshowReplies] = useState(false)

  // ============like comment==================

  function likeComment() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${_id}/comments/${comment._id}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate: handleLikeComment, isPending: pendingLike } = useMutation({
    mutationFn: likeComment,
    onSuccess: () => {
      // console.log(res.data.data.comment.likesCount);
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
    },
  });

  // ============delete comment===============

  function handleDeleteComment() {
    return axios.delete(
      `https://route-posts.routemisr.com/posts/${_id}/comments/${comment._id}`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { isPending, mutate } = useMutation({
    mutationFn: handleDeleteComment,
    onSuccess: (res) => {
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      query.invalidateQueries({ queryKey: ["getAllComments"] });
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
    },
    onError: (err) => {
      console.log(err);
      Swal.fire({
        position: "center",
        icon: "error",
        title: err.message,
        showConfirmButton: false,
        timer: 1500,
      });
    },
  });

  // ===========replies comment==============

   function getAllReply() {
    return axios.get(
      `https://route-posts.routemisr.com/posts/${post._id}/comments/${comment._id}/replies?page=1&limit=10`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const {data:dataAllReplies , isLoading, isError ,error} = useQuery({
    queryKey:["getAllReply",post._id,comment._id],
    queryFn:getAllReply,
  })

  // console.log(dataAllReplies?.data)
  const allReplies : RepliesComment[] = dataAllReplies?.data.data.replies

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
      <div className="py-3 px-4 my-1.5 border-gray-200 border rounded-2xl relative">
        <div className="flex justify-between">
          <div className="flex items-center gap-2">
            <img
              src={comment?.commentCreator.photo}
              className="w-9 h-9 border-2 border-white rounded-4xl"
              alt=""
            />
            <div>
              <p className="text-sm font-bold">
                {comment?.commentCreator.name}
              </p>
              <p className=" text-xs text-slate-500">
                {new Date(comment?.createdAt).toLocaleDateString("en-GB", {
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

          <div className=" relative">
            {userId === comment.commentCreator._id && (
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
        {isEditing && (
          <>
            <div className=" p-4">
              <CommentUpdate
                post={post}
                comment={comment}
                key={comment._id}
                onClose={() => setIsEditing(false)}
              />
            </div>
          </>
        )}
        <p className="py-1 px-5  rounded-lg mt-1 "> {comment.content}</p>
        <img src={comment.image} alt="" className="rounded-lg" />

        <div className="flex justify-between">
          <div className=" absolute -bottom-2 left-6">
            
            <button 
            onClick={()=> setshowReplies(!showReplies)}
            className="text-[10px] cursor-pointer font-bold text-blue-500 bg-blue-100 hover:bg-blue-200 px-1 rounded-2xl">all replies</button>
          
          </div>
          <div className="flex gap-2 justify-end px-3 font-bold absolute -bottom-2 right-3">
          
          <button
            disabled={pendingLike}
            onClick={() => handleLikeComment()}
            className={
              isLiked
                ? `text-[11px] disabled:cursor-not-allowed text-blue-500 cursor-pointer`
                : `cursor-pointer text-[11px] disabled:cursor-not-allowed`
            }
          >
            like
          </button>
          <button
            onClick={() => setisReplay(!isReplay)}
            className="text-[11px] cursor-pointer flex items-center gap-0.5"
          >
            reply <IoIosArrowDown className="mt-1" />
          </button>
        </div>
        </div>
      </div>
      {isReplay && (
        <div>
          <CreateReplayComment post={post} comment={comment} />
        </div>
      )}
      {showReplies&& <>
      {allReplies?.map((reply:RepliesComment)=>{return <div key={reply._id} className="w-[80%] mx-auto py-3 px-4 my-1.5 border-gray-200 border rounded-2xl">
        <div className="flex items-center gap-2">
            <img
              src={reply.commentCreator.photo}
              className="w-9 h-9 border-2 border-white rounded-4xl"
              alt=""
            />
            <div>
              <p className="text-sm font-bold">
                {reply.commentCreator.name}
              </p>
              <p className=" text-xs text-slate-500">
                {new Date(reply.createdAt).toLocaleDateString("en-GB", {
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
          <p className="text-[13px]">{reply.content}</p>
      </div>
      })}
      <div className="px-5">
        <button
      onClick={()=> setshowReplies(false)}
      className=" bg-slate-200 rounded-2xl p-0.5 hover:bg-slate-300 cursor-pointer"
      >
        <IoIosArrowUp className="text-blue-500" />
      </button>
      </div>
      </>}
    </>
  );
}
