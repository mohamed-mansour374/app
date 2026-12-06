import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { FaSpinner } from "react-icons/fa";
import { HiUserRemove } from "react-icons/hi";
import { RiUserAddFill } from "react-icons/ri";
import Swal from "sweetalert2";

export default function FollowButton({
  userId,
  initialFollowing = false,
}: {
  userId: string;
  initialFollowing?: boolean;
}) {
  const [following, setFollowing] = useState(initialFollowing);
  const query = useQueryClient();

  function followUser() {
    return axios.put(
      `https://route-posts.routemisr.com/users/${userId}/follow`,
      {},
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: followUser,
    onSuccess: (res) => {
      Swal.fire({
        position: "center",
        icon: "success",
        title: res.data.message,
        showConfirmButton: false,
        timer: 1500,
      });
      setFollowing(res.data.data.following);
      query.invalidateQueries({ queryKey: ["getSuggestion"] });
      query.invalidateQueries({ queryKey: ["getUserProfile"] });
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

  return (
    <button
      onClick={() => mutate()}
      disabled={isPending}
      className="text-[13px] font-bold mt-1 px-3 py-1 mx-auto flex items-center gap-1 justify-center text-blue-600 rounded-2xl bg-slate-100 hover:bg-slate-200 hover:text-blue-700 cursor-pointer"
    >
      {isPending ? (
        <FaSpinner />
      ) : following ? (
        <>
          <span>unfollow</span>
          <HiUserRemove />{" "}
        </>
      ) : (
        <>
          {" "}
          <span>follow</span> <RiUserAddFill className="" />
        </>
      )}
    </button>
  );
}
