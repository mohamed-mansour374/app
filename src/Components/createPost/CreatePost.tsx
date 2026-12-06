import { ImSpinner6 } from "react-icons/im";
import { IoIosCloseCircleOutline, IoMdImages } from "react-icons/io";
import { VscLiveShare } from "react-icons/vsc";
import { useContext, useRef, useState } from "react";
import axios from "axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";

export default function CreatePost() {
  const { userData } = useContext(AuthContext);

  const [isUploaded, setisUploaded] = useState("");
  const query = useQueryClient();
  const textInput = useRef<HTMLTextAreaElement>(null);
  const imgInput = useRef<HTMLInputElement>(null);

  function createPost(data: FormData) {
    return axios.post(`https://route-posts.routemisr.com/posts`, data, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")}`,
      },
    });
  }

  function clearForm() {
    textInput.current!.value = "";
    imgInput.current!.value = "";
    setisUploaded("");
  }

  const { isPending, mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: (res) => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] });
      query.invalidateQueries({ queryKey: ["getMyPosts"] });
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      clearForm();
    },
    onError: (err) => {
      Swal.fire({
        position: "top-end",
        icon: "error",
        title: err.message,
        showConfirmButton: false,
        timer: 1500,
      });
    },
    onSettled: () => {},
  });

  function handleCreatePost() {
    if (!textInput.current || !imgInput.current) return;
    if (textInput.current.value === "" && !imgInput.current.files?.[0]) return;

    const formData = new FormData();

    if (textInput.current.value) {
      formData.append("body", textInput.current.value);
    }

    const file = imgInput.current.files?.[0];
    if (file) formData.append("image", file);
    mutate(formData);
  }

  function handleImage(e: React.ChangeEvent<HTMLInputElement>) {
    const path = URL.createObjectURL(e.target.files?.[0] as File);
    setisUploaded(path);
  }

  return (
    <>
      <div className="mb-2">
        <div>
          <fieldset className="rounded-3xl border border-gray-300 shadow-sm px-3 py-2 ">
            <legend className="ml-4 text-sm font-bold bg-blue-100 text-blue-600 rounded-2xl px-2">
              Create New Post
            </legend>

            <div className="flex items-center justify-between px-2 py-1 w-full rounded-2xl bg-blue-50">
              <div className="flex items-center gap-2  justify-center">
                <img
                  src={userData?.photo}
                  className="w-9 h-9 border-2 border-white rounded-4xl"
                  alt=""
                />
                <div>
                  <p className="text-sm font-bold">{userData?.name}</p>
                </div>
              </div>
              <p className="font-bold text-blue-600">Welcome</p>
            </div>

            <div className="flex items-center mt-1 ">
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

              <textarea
                ref={textInput}
                rows={2}
                className="mx-3 bg-slate-100 text-heading text-sm rounded-3xl focus:ring-brand focus:border-brand block w-full px-3 py-2.5 placeholder:text-body"
                placeholder="What's on your mind?..."
              />

              <button
                disabled={isPending}
                onClick={() => handleCreatePost()}
                type="submit"
                className="disabled:bg-slate-300 disabled:cursor-not-allowed inline-flex justify-center p-2 text-fg-brand rounded-full cursor-pointer bg-blue-200 hover:text-blue-800 hover:bg-blue-300"
              >
                {isPending ? (
                  <>
                    <ImSpinner6 className="animate-spin" />
                  </>
                ) : (
                  <>
                    <VscLiveShare className="text-[1.25rem] text-blue-600 " />
                  </>
                )}

                <span className="sr-only">Send message</span>
              </button>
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
          </fieldset>
        </div>
      </div>
    </>
  );
}
