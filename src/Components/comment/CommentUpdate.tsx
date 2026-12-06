import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { ImSpinner6 } from "react-icons/im";
import { IoIosCloseCircleOutline, IoMdImages } from "react-icons/io";
import type { PostsTyps } from "../Typs/Post.Typs";
import type { CommentType } from "../Typs/Comment.Type";
import { useRef, useState } from "react";
import { FcCancel } from "react-icons/fc";
import { MdOutlineDoneOutline } from "react-icons/md";
import Swal from "sweetalert2";

export default function CommentUpdate({
  comment,
  post,
  onClose,
}: {
  comment: CommentType;
  post: PostsTyps;
  onClose: () => void;
}) {
  const { _id } = post;

  const formData = new FormData();
  const [isUploaded, setisUploaded] = useState(comment.image);
  const [text, settext] = useState(comment.content);
  const imgInput = useRef<HTMLInputElement>(null);
  const query = useQueryClient();

  function commentEdit() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${_id}/comments/${comment._id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: commentEdit,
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
      onClose();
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

  function handleUpdateComment() {
    formData.append("content", text);
    const newFile = imgInput.current?.files?.[0];
    if (newFile) formData.append("image", newFile);
    mutate();
  }

  function handleImage(e:React.ChangeEvent<HTMLInputElement>) {
    const path = URL.createObjectURL(e.target.files?.[0] as File);
    setisUploaded(path);
  }

  function removeImage() {
    setisUploaded("");
    if (imgInput.current) imgInput.current.value = "";
  }

  return (
    <>
      <div className="relative ">
        <div className="flex items-center px-3 py-2 rounded-3xl border border-gray-300 shadow-sm  ">
          <input
            ref={imgInput}
            onChange={handleImage}
            hidden
            id="img"
            type="file"
          />
          <label
            htmlFor="img"
            className="p-2 text-body rounded-lg bg-blue-200 cursor-pointer hover:bg-blue-400"
          >
            <IoMdImages className="text-[1.25rem]" />
            <span className="sr-only">Upload image</span>
          </label>
          <textarea
            rows={1}
            className="mx-3 bg-neutral-primary-medium text-heading text-sm rounded-3xl focus:ring-brand focus:border-brand block w-full px-3 py-2.5 placeholder:text-body"
            placeholder="Update Comment..."
            defaultValue={""}
            onChange={(e) => settext(e.target.value)}
          />
        </div>
        {isUploaded && (
          <div className=" relative p-2">
            <img src={isUploaded} alt="" className=" rounded-2xl" />
            <IoIosCloseCircleOutline
              onClick={() => removeImage()}
              className=" absolute text-white top-3 right-3 size-7 cursor-pointer"
            />
          </div>
        )}
        <div className="bg-white px-1 py-1 rounded-lg shadow-2xl border border-slate-300 absolute -top-13.75 right-2.5">
          <ul className="flex-col flex gap-1 text-sm cursor-pointer">
            <li className=" bg-slate-50 hover:bg-slate-300 px-3  rounded-sm">
              <button
                disabled={isPending}
                className="disabled:bg-slate-300 disabled:cursor-not-allowed flex gap-1 font-bold text-blue-600 items-center justify-center w-full"
                onClick={() => handleUpdateComment()}
              >
                {isPending ? (
                  <>
                    <ImSpinner6 className="animate-spin" />
                  </>
                ) : (
                  <>
                    Save <MdOutlineDoneOutline className="text-blue-600" />
                  </>
                )}
              </button>
            </li>
            <li className=" bg-slate-50 hover:bg-slate-300 px-3  rounded-sm">
              <button
                className="flex gap-1 font-bold text-red-500 items-center w-full justify-center"
                onClick={onClose}
              >
                Cancel <FcCancel className="size-4" />
              </button>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
