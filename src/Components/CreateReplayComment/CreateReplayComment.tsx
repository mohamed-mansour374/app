import axios from "axios";
import type { PostsTyps } from "../Typs/Post.Typs";
import type { CommentType } from "../Typs/Comment.Type";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { RiSendInsFill } from "react-icons/ri";
import { ImSpinner6 } from "react-icons/im";
import { IoMdImages } from "react-icons/io";
import Swal from "sweetalert2";

export default function CreateReplayComment({
  post,
  comment,
}: {
  post: PostsTyps;
  comment: CommentType;
}) {
  const form = useForm({
    defaultValues: {
      content: "",
      image: "",
    },
  });

  const query = useQueryClient();
  const { register, handleSubmit, reset } = form;
  const formData = new FormData();

  function createReply() {
    return axios.post(
      `https://route-posts.routemisr.com/posts/${post._id}/comments/${comment._id}/replies`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationKey: ["createReply"],
    mutationFn: createReply,
    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getAllReply"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
      query.invalidateQueries({ queryKey: ["getSinglePost"] });
      query.invalidateQueries({ queryKey: ["getUserPosts"] });
      reset();

      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
    },
  });

  function handleCreateReply(values: { content: string; image: string }) {
    if (!values.content && !values.image) return;

    if (values.content) {
      formData.append("content", values.content);
    }

    if (values.image) {
      formData.append("image", values.image[0]);
    }

    mutate();
  }

  return (
    <>
      <div className="px-4 lg:w-120 my-1 mx-auto">
        <form onSubmit={handleSubmit(handleCreateReply)}>
          <div className="flex items-center px-3 py-2 rounded-3xl border border-gray-300 shadow-sm ">
            <input {...register("image")} hidden id="img" type="file" />
            <label
              htmlFor="img"
              className="p-2 text-body rounded-lg bg-blue-200 cursor-pointer hover:bg-blue-400"
            >
              <IoMdImages className="text-[1.25rem]" />
              <span className="sr-only">Upload image</span>
            </label>

            <textarea
              {...register("content")}
              rows={1}
              className="mx-3 bg-neutral-primary-medium text-heading text-sm rounded-3xl focus:ring-brand focus:border-brand block w-full px-3 py-2.5 placeholder:text-body"
              placeholder="Add Reply..."
              defaultValue={""}
            />
            <button
              disabled={isPending}
              type="submit"
              className="disabled:bg-slate-300 disabled:cursor-not-allowed inline-flex justify-center p-2 text-fg-brand rounded-full cursor-pointer bg-blue-200 hover:text-blue-800 hover:bg-blue-300"
            >
              {isPending ? (
                <ImSpinner6 className="animate-spin" />
              ) : (
                <RiSendInsFill className="text-[1.25rem] text-blue-600 " />
              )}
              <span className="sr-only">Send message</span>
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
