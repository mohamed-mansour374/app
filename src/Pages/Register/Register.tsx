import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  RegisterSchema,
  type RegisterSchemaType,
} from "../schemas/auth.schema";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast, Zoom } from "react-toastify";
import { Helmet } from "react-helmet";
import { FaEye, FaEyeSlash } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();
  const [apiError, setapiError] = useState(null);
  const [isLoding, setisLoding] = useState(false);
  const [show, setShow] = useState(false);
  const [showRepassword, setShowRepassword] = useState(false);

  const form = useForm<RegisterSchemaType>({
    defaultValues: {
      name: "",
      email: "",
      dateOfBirth: "",
      gender: "male",
      password: "",
      rePassword: "",
    },

    resolver: zodResolver(RegisterSchema),

    mode: "onChange",
  });

  const { register, handleSubmit, formState } = form;

  function handleRegister(values: RegisterSchemaType) {
    setisLoding(true);

    axios
      .post(`https://route-posts.routemisr.com/users/signup`, values)
      .then((res) => {
        if (res.data.success) {
          toast.success(res.data.message, {
            position: "bottom-right",
            autoClose: 1500,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: false,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Zoom,
          });

           setTimeout(()=>{
            navigate("/login");
          },2000)
        }
      })
      .catch((err) => {
        toast.error(apiError,{
            position:"bottom-right",
            autoClose: 3000,
            closeOnClick: true,
            draggable: true,
            theme: "light",
        })
        setapiError(err.response.data.message);
      })
      .finally(() => {
        setisLoding(false);
      });
  }

  return (
    <>
    <Helmet>
      <title>Register</title>
    </Helmet>
    <div className="sm:w-[70%] md:w-[60%] lg:w-[40%] border border-gray-300 rounded-2xl mx-auto shadow-2xl bg-blue-50 p-5 ">
      <h1 className=" text-blue-700 text-4xl font-bold text-center my-2">
        Register Now
      </h1>

      {/* {apiError && (
        <p className="bg-red-500 text-white text-center font-bold p-2 w-[380px] mx-auto rounded-2xl mb-1  ">
          {apiError}
        </p>
      )} */}

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="w-full px-7 "
      >
        <div className="mb-2">
          <label
            htmlFor="name"
            className="block mb-1 text-sm font-medium text-heading"
          >
            *Name
          </label>
          <input
            {...register(
              "name"
            )}
            type="text"
            id="name"
            className="bg-neutral-secondary-medium border rounded-2xl border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2 shadow-xs placeholder:text-body"
            placeholder="Enter Your Name"
          />
          {formState.errors.name?.message && (
            <p className=" p-2 text-[0.72rem] text-red-600 font-bold">
              {formState.errors.name?.message}
            </p>
          )}
        </div>
        <div className="mb-2">
          <label
            htmlFor="email"
            className="block mb-1 text-sm font-medium text-heading"
          >
            *Email
          </label>
          <input
            {...register(
              "email"
            )}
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
        <div className="mb-2">
          <label
            htmlFor="dateOfBirth"
            className="block mb-1 text-sm font-medium text-heading"
          >
            *Enter Your Birthday
          </label>
          <input
            {...register(
              "dateOfBirth"
            )}
            type="date"
            id="dateOfBirth"
            className="bg-neutral-secondary-medium border rounded-2xl border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2 shadow-xs placeholder:text-body"
          />
          {formState.errors.dateOfBirth?.message && (
            <p className=" p-2 text-[0.72rem] text-red-600 font-bold">
              {formState.errors.dateOfBirth?.message}
            </p>
          )}
        </div>
        <div className="mb-2">
          <label
            htmlFor="password"
            className="block mb-1 text-sm font-medium text-heading"
          >
            *Password
          </label>
          <div className="relative">
            <input
            {...register(
              "password"
            )}
            type={show ? "text" : "password"}
            id="password"
            className="bg-neutral-secondary-medium border rounded-2xl border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2 shadow-xs placeholder:text-body"
            placeholder="••••••••"
          />
          <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
        >
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>
          </div>
          {formState.errors.password?.message && (
            <p className="p-2 text-[0.72rem] text-red-600 font-bold">
              {formState.errors.password?.message}
            </p>
          )}
        </div>
        <div className="mb-3">
          <label
            htmlFor="password"
            className="block mb-1 text-sm font-medium text-heading"
          >
            *Re-password
          </label>
          <div className="relative">
            <input
            {...register(
              "rePassword"
            )}
            type={showRepassword ? "text" : "password"}
            id="rePassword"
            className="bg-neutral-secondary-medium border rounded-2xl border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2 shadow-xs placeholder:text-body"
            placeholder="••••••••"
          />
          <button
          type="button"
          onClick={() => setShowRepassword(!showRepassword)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 cursor-pointer"
        >
          {showRepassword ? <FaEyeSlash /> : <FaEye />}
        </button>
          </div>
          {formState.errors.rePassword?.message && (
            <p className=" p-2 text-[0.72rem] text-red-600 font-bold ">
              {formState.errors.rePassword?.message}
            </p>
          )}
        </div>

        <div className="flex gap-3 items-center">
          <div className="flex items-center mb-3">
            <input
              {...register("gender")}
              id="country-option-1"
              type="radio"
              defaultValue="male"
              className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
              defaultChecked
            />
            <label
              htmlFor="country-option-1"
              className="select-none ms-2 text-sm font-medium text-heading"
            >
              Male
            </label>
          </div>
          <div className="flex items-center mb-3">
            <input
              {...register("gender")}
              id="country-option-2"
              type="radio"
              defaultValue="female"
              className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none"
            />
            <label
              htmlFor="country-option-2"
              className="select-none ms-2 text-sm font-medium text-heading"
            >
              female
            </label>
          </div>
        </div>

        <button
          disabled={isLoding}
          type="submit"
          className="
           disabled:bg-slate-800 disabled:cursor-not-allowed
          text-white bg-blue-600 w-full transition-all rounded-2xl cursor-pointer hover:bg-blue-700 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          {isLoding ? "Loading..." : "Register"}
        </button>
        <div className="flex justify-center mt-1.5 text-blue-600 font-bold underline">
          <Link to="/login">Do you have an account? Login</Link>
        </div>
      </form>
    </div>
    </>
  );
}
