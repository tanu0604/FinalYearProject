import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from 'axios';
import Swal from "sweetalert2";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  loginFailure,
  loginProgress,
  loginSuccess,
} from "../../redux/UserSlice.js";
import { motion } from "framer-motion";
import { useInView } from 'react-intersection-observer';

function SignIn() {
  const [data, setData] = useState({ email: "", password: "" });
  const [isPassVisible, setIsPassVisible] = useState(false);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.user.loading);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginProgress());
    axios
      .post("https://hmsmern.onrender.com/auth/login", data)
      .then((res) => {
        if (res.data.role === "patient") {
          const user = res.data.user;
          dispatch(login(user));
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(user));
          navigate("/user-profile");
          dispatch(loginSuccess());
        } else if (res.data.role === "admin") {
          const user = res.data.user;
          dispatch(login(user));
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(user));
          navigate("/admin-dashboard");
          dispatch(loginSuccess());
        } else {
          dispatch(loginFailure());
          Swal.fire({
            title: "Invalid Role!",
            icon: "error",
            confirmButtonText: "Ok",
            text: "Login Through Your Respective Page!",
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
    <motion.section className="bg-white h-screen w-screen flex items-center justify-center">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
        transition={{ duration: 1.5 }}
        whileInView={{ opacity: 1 }}
        className="w-full max-w-md rounded-xl p-6"
      >
        <div className="bg-pink-100 shadow-lg rounded-lg p-6">
          <h2 className="text-center text-2xl font-bold text-black mb-2">
            Sign in to your account
          </h2>
          <p className="text-center text-black mb-4">
            Don't have an account?{" "}
            <Link to="/sign-up" className="font-semibold text-blue-600 hover:underline">
              Create one
            </Link>
          </p>
          <form className="space-y-4">
            <div>
              <label className="block text-gray-900 font-medium mb-1">Email</label>
              <input
                type="email"
                placeholder="Email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div>
              <label className="block text-gray-900 font-medium mb-1">Password</label>
              <div className="flex items-center border border-gray-400 rounded-md">
                <input
                  type={isPassVisible ? "text" : "password"}
                  placeholder="Password"
                  value={data.password}
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  className="w-full h-10 px-3 rounded-l-md focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsPassVisible(!isPassVisible)}
                  className="px-3"
                >
                  {isPassVisible ? "Hide" : "Show"}
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-black text-white py-2 rounded-md font-semibold hover:bg-gray-800 transition"
            >
              Sign In
            </button>
          </form>
          <div className="mt-4 space-y-2">
            <button
              onClick={() => navigate("/doctor-sign-in")}
              className="w-full bg-white border border-gray-400 text-gray-700 py-2 rounded-md hover:bg-gray-100 transition"
            >
              Sign In as Doctor
            </button>
            <button
              onClick={() => navigate("/nurse-sign-in")}
              className="w-full bg-white border border-gray-400 text-gray-700 py-2 rounded-md hover:bg-gray-100 transition"
            >
              Sign In as Nurse
            </button>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default SignIn;
