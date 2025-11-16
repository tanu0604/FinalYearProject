import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useInView } from 'react-intersection-observer';

function SignUp() {
  const [data, setData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    axios
      .post("https://hmsmern.onrender.com/auth/register", data)
      .then((res) => {
        if (res.data.message === "Success") {
          Swal.fire({
            title: "Success",
            icon: "success",
            text: "Registration Successful! Please Sign In.",
          });
          navigate("/sign-in");
        }
      })
      .catch(() => {
        Swal.fire({
          title: "Error",
          icon: "error",
          text: "Error Registering User! Please Try Again!",
        });
      });
  };

  return (
    <motion.section className='bg-white min-h-screen flex flex-col'>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
        transition={{ duration: 1.2 }}
        className="flex items-center justify-center px-4 py-24"
      >
        <div className="w-full max-w-md bg-pink-100 shadow-lg rounded-xl p-8">
          <h2 className="text-center text-3xl font-bold text-black mb-4">
            Create Your Account
          </h2>
          <p className="text-center text-gray-700 mb-6">
            Already have an account?{' '}
            <Link to="/sign-in" className="text-blue-600 font-medium hover:underline">
              Sign In
            </Link>
          </p>
          <form className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-gray-800 font-medium mb-1">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Full Name"
                value={data.userName}
                onChange={(e) => setData({ ...data, userName: e.target.value })}
                className="w-full h-12 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-800 font-medium mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="w-full h-12 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-gray-800 font-medium mb-1">
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Password"
                value={data.password}
                onChange={(e) => setData({ ...data, password: e.target.value })}
                className="w-full h-12 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
              />
            </div>
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-black text-white py-3 rounded-md font-semibold hover:bg-gray-800 transition transform active:scale-95"
            >
              Sign Up
            </button>
          </form>
        </div>
      </motion.div>
    </motion.section>
  );
}

export default SignUp;
