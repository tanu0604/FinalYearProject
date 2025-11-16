import React,{useState} from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  loginFailure,
  loginProgress,
  loginSuccess,
} from "../../redux/UserSlice.js";
import {motion } from "framer-motion";
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';

function DoctorAuth() {

  const { ref, inView } = useInView({
    triggerOnce: true, 
    threshold: 0.3, 
  });

  const[data,setData]= useState({
    email:"",
    password:""
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.user.loading);
  const [isPassVisible , setIsPassVisible] = useState(false);

  const handleVisible = () =>{
    setIsPassVisible(!isPassVisible);
  }

  const handleSubmit = async(e)=>{
    e.preventDefault();
    dispatch(loginProgress());
    axios
      .post("https://hmsmern.onrender.com/auth/login", data)
      .then((res)=>{
        if(res.data.role === "doctor"){
          const user = res.data.user;
          dispatch(login(user));
          localStorage.setItem('token', res.data.token);
          localStorage.setItem('user', JSON.stringify(res.data.user));
          navigate('/doctor-profile')
          dispatch(loginSuccess());
        } else {
          dispatch(loginFailure());
          Swal.fire({
            title: "Invalid Role!",
            icon: "error",
            text: "Login Through Your Respective Page!",
          });
        }
      })
      .catch((err)=>{
        dispatch(loginFailure());
        Swal.fire({
          title: "Invalid Credentials!",
          icon: "error",
          text: err,
        });
      });
  }

  return (
    <section className="bg-white min-h-screen w-full flex justify-center items-center p-4">
      
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 40 }} 
        transition={{ duration: 1.2 }}
        className="w-full max-w-md bg-[#FFD6E8] p-6 rounded-2xl shadow-xl border border-pink-200"
      >

        <h2 className="text-center text-3xl font-bold text-black">
          Doctor Sign In
        </h2>

        <p className="mt-2 text-center text-sm text-black">
          Login As Patient?{" "}
          <Link
            to="/sign-in"
            className="font-semibold text-blue-600 hover:underline"
          >
            Click Here
          </Link>
        </p>

        <form className="mt-8">
          <div className="space-y-5">

            {/* Email */}
            <div>
              <label className="text-base font-medium text-black">
                Email Address
              </label>
              <div className="mt-2 flex items-center border border-black rounded-lg">
                <input
                  className="flex h-10 w-full bg-transparent outline-none px-3 text-black"
                  type="email"
                  placeholder="Email"
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  value={data.email}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-base font-medium text-black">
                Password
              </label>
              <div className="mt-2 flex items-center border border-black rounded-lg">
                <input
                  className="flex h-10 w-full bg-transparent outline-none px-3 text-black"
                  type={!isPassVisible ? "password" : "text"}
                  placeholder="Password"
                  onChange={(e) => setData({ ...data, password: e.target.value })}
                  value={data.password}
                />

                {/* Eye toggle */}
                {!isPassVisible ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    onClick={handleVisible}
                    viewBox="0 0 24 24"
                    className="size-7 mr-2 cursor-pointer"
                    fill="currentColor"
                  >
                    <path d="M3 12C5 7 9 4 12 4s7 3 9 8c-2 5-6 8-9 8s-7-3-9-8zm9 4a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    onClick={handleVisible}
                    viewBox="0 0 24 24"
                    className="size-7 mr-2 cursor-pointer"
                    fill="currentColor"
                  >
                    <path d="M2 4l18 18-1.5 1.5L18 20c-2 1-4 2-6 2-5 0-9-3-11-8a17 17 0 0 1 4-6L.5 5.5 2 4zm9 4a4 4 0 0 1 4 4c0 .3 0 .7-.1 1L9 8.1c.3-.1.7-.1 1-.1zm0 8a4 4 0 0 1-4-4c0-.3 0-.7.1-1l6 6c-.3.1-.7.1-1 .1z" />
                  </svg>
                )}
              </div>
            </div>

            {/* Button */}
            <button
              onClick={handleSubmit}
              type="button"
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition"
            >
              Sign In
            </button>

          </div>
        </form>

      </motion.div>

    </section>
  );
}

export default DoctorAuth;
