import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Swal from "sweetalert2";

export default function ChangePassword() {
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showOld, setShowOld] = useState(false);

  function changeOldPassword() {
    return axios.patch(
      `https://route-posts.routemisr.com/users/change-password`,
      { password, newPassword },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("userToken")}`,
        },
      },
    );
  }

  const { mutate, isPending } = useMutation({
    mutationFn: changeOldPassword,
    onSuccess: (res) => {
      localStorage.setItem("userToken", res.data.data.token);
    },
    onError: (err) => {
      Swal.fire({
        position: "center",
        icon: "error",
        title: (err as any).response?.data?.message || err.message,
        showConfirmButton: false,
        timer: 2000,
      });
    },
  });

  return (
    <div className="sm:w-[40%] md:w-[50%] lg:w-[30%] border border-gray-300 rounded-2xl mx-auto shadow-2xl bg-blue-50 p-5  flex flex-col gap-3">
      <div className=" relative">
        <input
          type={showOld ? "text" : "password"}
          placeholder="Old password"
          className="border rounded-xl p-2 w-full pr-10"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="button"
          onClick={() => setShowOld(!showOld)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
        >
          {showOld ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
      <input
        type={showOld ? "text" : "password"}
        placeholder="New password"
        className="border rounded-xl p-2 w-full pr-10"
        onChange={(e) => setNewPassword(e.target.value)}
      />
      <button
        onClick={() => mutate()}
        disabled={isPending}
        className="bg-blue-600 text-white rounded-xl p-2"
      >
        {isPending ? "Loading..." : "Change Password"}
      </button>
    </div>
  );
}
