import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { LoginSchema, type LoginSchemaType } from "../schemas/auth.schema";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import Swal from "sweetalert2";
import { Helmet } from "react-helmet";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const [apiError, setapiError] = useState("");
  const [isLoding, setisLoding] = useState(false);
  const { setUserLogin, setUserData } = useContext(AuthContext);
  const [showOld, setShowOld] = useState(false);

  const form = useForm<LoginSchemaType>({
    defaultValues: {
      email: "",
      password: "",
    },

    resolver: zodResolver(LoginSchema),

    mode: "onChange",
  });

  const { register, handleSubmit, formState } = form;

  function handleLogin(values: LoginSchemaType) {
    setisLoding(true);

    axios
      .post(`https://route-posts.routemisr.com/users/signin`, values)
      .then((res) => {
        if (res.data.success) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: res.data.message,
            showConfirmButton: false,
            timer: 1500,
          });

          localStorage.setItem("userToken", res.data.data.token);
          setUserLogin(res.data.data.token);

          localStorage.setItem("userData", JSON.stringify(res.data.data.user));
          setUserData(res.data.data.user);

          setTimeout(() => {
            navigate("/home");
          }, 2000);
        }
      })
      .catch((err) => {
        Swal.fire({
          position: "center",
          icon: "error",
          title: (apiError),
          showConfirmButton: false,
          timer: 2000,
        });

        setapiError(err.response.data.message);
      })
      .finally(() => {
        setisLoding(false);
      });
  }

  return (
    <>
      <Helmet>
        <title>Login</title>
      </Helmet>
      <div className="sm:w-[70%] md:w-[60%] lg:w-[40%] border border-gray-300 rounded-2xl mx-auto shadow-2xl bg-blue-50 p-5 ">
        <div>
          <h1 className=" text-blue-700 text-4xl font-bold text-center my-2">
            Login Now
          </h1>

          <form onSubmit={handleSubmit(handleLogin)} className="w-full px-7">
            <div className="mb-2">
              <label
                htmlFor="email"
                className="block mb-1 text-sm font-medium text-heading"
              >
                *Email
              </label>
              <input
                {...register("email")}
                type="email"
                id="email"
                className="bg-neutral-secondary-medium border rounded-2xl border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2 shadow-xs placeholder:text-body"
                placeholder="Enter Your Email"
              />
              {formState.errors.email?.message && (
                <p className=" p-2 text-[0.72rem] text-red-600 font-bold">
                  {formState.errors.email?.message}
                </p>
              )}
            </div>

            <div className="mb-2 ">
              <label
                htmlFor="password"
                className="block mb-1 text-sm font-medium text-heading"
              >
                *Password
              </label>
              <div className=" relative">
                <input
                {...register("password")}
                 type={showOld ? "text" : "password"}
                id="password"
                className="bg-neutral-secondary-medium border rounded-2xl border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2 shadow-xs placeholder:text-body"
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowOld(!showOld)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
              >
                {showOld ? <FaEyeSlash /> : <FaEye />}
              </button>
              </div>
              {formState.errors.password?.message && (
                <p className="p-2 text-[0.72rem] text-red-600 font-bold">
                  {formState.errors.password?.message}
                </p>
              )}
            </div>

            <button
              disabled={isLoding}
              type="submit"
              className="
           disabled:bg-slate-800 disabled:cursor-not-allowed
          text-white bg-blue-600 w-full transition-all rounded-2xl cursor-pointer hover:bg-blue-700 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
            >
              {isLoding ? "Loading..." : "Login"}
            </button>
            <div className="flex justify-center my-1.5 text-blue-600 font-bold underline">
              <Link to="/register">Don't have an account? Register</Link>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
