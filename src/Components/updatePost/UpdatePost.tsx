import axios from "axios";
import type { PostsTyps } from "../Typs/Post.Typs";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";
import { MdOutlineDoneOutline } from "react-icons/md";
import { FcCancel } from "react-icons/fc";
import { IoIosCloseCircleOutline, IoMdImages } from "react-icons/io";
import Swal from "sweetalert2";
import { ImSpinner6 } from "react-icons/im";

export default function UpdatePost({post, onClose,}: { post: PostsTyps; onClose: () => void;}) {
  const { body, image } = post;

  const [isUploaded, setisUploaded] = useState(image);
  const [text, settext] = useState(body);
  const imgInput = useRef<HTMLInputElement>(null);
  const query = useQueryClient();

  const formData = new FormData();

  function handleUpdatePost() {
    return axios.put(
      `https://route-posts.routemisr.com/posts/${post._id}`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }


  const { isPending, mutate } = useMutation({
    mutationFn: handleUpdatePost,
    onSuccess: (res) => {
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

  function editePost() {
    formData.append("body", text);
    const newFile = imgInput.current?.files?.[0];
    if (newFile) formData.append("image", newFile);
    mutate();
  }

  function handleImage(e:React.ChangeEvent<HTMLInputElement>) {
    const path = URL.createObjectURL(e.target.files?.[0] as File);
    setisUploaded(path);
  }

  return (
    <div className="relative">
      <div className="flex">
        <textarea
          rows={1}
          className="mx-3 border bg-slate-300 text-heading text-sm rounded-3xl focus:ring-brand focus:border-brand block w-full px-3 py-2.5 placeholder:text-body"
          placeholder="What's on your mind?..."
          value={text}
          onChange={(e) => settext(e.target.value)}
        />
        <label className="p-2 text-body rounded-lg bg-blue-200 cursor-pointer hover:bg-blue-400">
          <input
            ref={imgInput}
            onChange={handleImage}
            className=" hidden"
            type="file"
            accept="image/*"
          />
          <IoMdImages className="text-[1.25rem]" />
          <span className="sr-only">Upload image</span>
        </label>
      </div>
      {isUploaded && (
        <div className=" relative p-2">
          <img src={isUploaded} alt="" className=" rounded-2xl" />
          <IoIosCloseCircleOutline
            onClick={() => setisUploaded("")}
            className=" absolute text-white top-3 right-3 size-7 cursor-pointer"
          />
        </div>
      )}
      <div className="bg-white px-1 py-1 rounded-lg shadow-2xl border border-slate-300 absolute top-full right-0">
        <ul className="flex-col flex gap-1 text-sm cursor-pointer">
          <li className=" bg-slate-50 hover:bg-slate-300 px-3  rounded-sm">
            <button
              disabled={isPending}
              className="disabled:bg-slate-300 disabled:cursor-not-allowed flex gap-1 font-bold text-blue-600 items-center justify-center w-full"
              onClick={() => editePost()}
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
  );
}
