import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  loginFailure,
  loginProgress,
  loginSuccess,
} from "../../redux/UserSlice.js";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

function NurseAuth() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const [data, setData] = React.useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.user.loading);

  const [isPassVisible, setIsPassVisible] = useState(false);

  const handleVisible = () => {
    setIsPassVisible(!isPassVisible);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginProgress());
    axios
      .post("https://hmsmern.onrender.com/auth/login", data)
      .then((res) => {
        if (res.data.role === "nurse") {
          const user = res.data.user;
          dispatch(login(user));
          localStorage.setItem("token", res.data.token);
          localStorage.setItem("user", JSON.stringify(res.data.user));
          navigate("/nurse-profile");
          dispatch(loginSuccess());
        } else if (
          res.data.role === "doctor" ||
          res.data.role === "admin" ||
          res.data.role === "user"
        ) {
          dispatch(loginFailure());
          Swal.fire({
            title: "Invalid Role!",
            icon: "error",
            confirmButtonText: "Ok",
            text: "Login Through Your Respective Page!",
          });
        } else {
          dispatch(loginFailure());
          Swal.fire({
            title: "Invalid Access!",
            icon: "error",
            confirmButtonText: "Ok",
            text: "You are not authorized to access this page!",
          });
        }
      })
      .catch(() => {
        dispatch(loginFailure());
        Swal.fire({
          title: "Invalid Credentials!",
          icon: "error",
          confirmButtonText: "Ok",
          text: "Please Check Your Credentials and Try Again!",
        });
      });
  };

  return (
    <section className="bg-white h-screen w-screen">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
        transition={{ duration: 1.5 }}
        className="flex items-center justify-center h-full max-w-7xl m-auto md:w-[60%] rounded-xl lg:w-[40%]"
      >
        <div className="xl:mx-auto xl:w-full xl:max-w-sm 2xl:max-w-md bg-pink-100 shadow-xl p-6 rounded-xl border border-blue-200">
          <h2 className="text-center text-3xl font-bold text-black mb-2">
            Nurse Sign In
          </h2>

          <p className="mt-2 text-center text-sm text-black">
            Login As A Patient?{" "}
            <Link
              to="/sign-in"
              className="font-semibold text-blue-700 hover:underline"
            >
              Click Here
            </Link>
          </p>

          <form className="mt-8">
            <div className="space-y-5">
              {/* Email */}
              <div>
                <label className="text-base font-medium text-gray-900">
                  Email Address
                </label>
                <div className="mt-2 flex items-center border-2 border-black rounded-lg bg-white">
                  <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) =>
                      setData({ ...data, email: e.target.value })
                    }
                    value={data.email}
                    className="flex h-10 w-full rounded-md outline-none bg-transparent px-3 py-2 text-sm placeholder:text-gray-600"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-base font-medium text-gray-900">
                  Password
                </label>

                <div className="mt-2 flex items-center border-2 border-black rounded-lg bg-white">
                  <input
                    type={isPassVisible ? "text" : "password"}
                    placeholder="Password"
                    onChange={(e) =>
                      setData({ ...data, password: e.target.value })
                    }
                    value={data.password}
                    className="flex h-10 w-full rounded-md outline-none bg-transparent px-3 py-2 text-sm placeholder:text-gray-600"
                  />

                  {/* Eye toggle icons (unchanged logic) */}
                  {!isPassVisible ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      onClick={handleVisible}
                      viewBox="0 0 24 24"
                      className="size-7 pe-2 cursor-pointer text-black"
                      fill="currentColor"
                    >
                      <path d="M1.18164 12C2.12215 6.87976 6.60812 3 12.0003 3C17.3924 3 21.8784 6.87976 22.8189 12C21.8784 17.1202 17.3924 21 12.0003 21C6.60812 21 2.12215 17.1202 1.18164 12ZM12.0003 17C14.7617 17 17.0003 14.7614 17.0003 12C17.0003 9.23858 14.7617 7 12.0003 7C9.23884 7 7.00026 9.23858 7.00026 12C7.00026 14.7614 9.23884 17 12.0003 17ZM12.0003 15C10.3434 15 9.00026 13.6569 9.00026 12C9.00026 10.3431 10.3434 9 12.0003 9C13.6571 9 15.0003 10.3431 15.0003 12C15.0003 13.6569 13.6571 15 12.0003 15Z"></path>
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      onClick={handleVisible}
                      viewBox="0 0 24 24"
                      className="size-7 pe-2 cursor-pointer text-black"
                      fill="currentColor"
                    >
                      <path d="M4.52047 5.93457L1.39366 2.80777L2.80788 1.39355L22.6069 21.1925L21.1927 22.6068L17.8827 19.2968C16.1814 20.3755 14.1638 21.0002 12.0003 21.0002C6.60812 21.0002 2.12215 17.1204 1.18164 12.0002C1.61832 9.62282 2.81932 7.5129 4.52047 5.93457Z"></path>
                    </svg>
                  )}
                </div>
              </div>

              {/* Button */}
              <button
                type="button"
                onClick={handleSubmit}
                className="w-full rounded-md bg-black px-3.5 py-2.5 font-semibold text-white hover:bg-gray-900 active:scale-95 transition"
              >
                Get Started
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
}

export default NurseAuth;
