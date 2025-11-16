import React, { useState } from "react";
import Navbar from "../Shared/Navbar";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

function ContactUs() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhoneNo] = useState("");
  const [message, setComment] = useState("");

  const resetForm = () => {
    setName("");
    setEmail("");
    setPhoneNo("");
    setComment("");
  };

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://hmsmern.onrender.com/user/add-contact-us", {
        name,
        phone,
        email,
        message,
      });
      Swal.fire({
        title: "Success",
        icon: "success",
        confirmButtonText: "Ok",
        text: "Message Sent Successfully! We will get back to you soon!",
      });
      resetForm();
    } catch (err) {
      Swal.fire({
        title: "Error",
        icon: "error",
        confirmButtonText: "Ok",
        text: "Error Sending Message! Please Try Again!",
      });
    }
  };

  return (
    <section className="bg-white min-h-screen">
      <Navbar />
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 20 }}
        transition={{ duration: 1.2 }}
        className="flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-16 py-16 px-4 lg:px-20"
      >
        {/* Contact Details */}
        <div className="flex flex-col gap-6 w-full lg:w-1/2 bg-blue-50 p-6 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-blue-800">Locate Us</h2>
          <p className="text-gray-700 text-lg font-medium">MedConnect Kolkata - India</p>
          <p className="text-gray-600 text-base">
            MedConnect, RandomAddress, ExampleBlah, Kolkata – XXXXXX, West Bengal, India
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <h3 className="text-blue-800 font-semibold text-xl">Telephone</h3>
              <p className="text-gray-600">+91 123 456 7890</p>
            </div>
            <div>
              <h3 className="text-blue-800 font-semibold text-xl">Emergency</h3>
              <p className="text-gray-600">+91 123 456 7890</p>
            </div>
            <div>
              <h3 className="text-blue-800 font-semibold text-xl">Corporate Enquiries</h3>
              <p className="text-gray-600">+91 123 456 7890</p>
            </div>
            <div>
              <h3 className="text-blue-800 font-semibold text-xl">Email</h3>
              <p className="text-gray-600">feedback@medconnect.org</p>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
          transition={{ duration: 1.5 }}
          className="w-full lg:w-1/2 bg-blue-100 p-6 rounded-xl shadow-xl flex flex-col gap-4"
        >
          <h2 className="text-3xl font-semibold text-blue-800 text-center mb-4">Get in Touch</h2>
          <input
            type="text"
            placeholder="Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
          />
          <input
            type="number"
            placeholder="Phone / Mobile *"
            value={phone}
            onChange={(e) => setPhoneNo(e.target.value)}
            className="w-full h-12 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
          />
          <input
            type="email"
            placeholder="Email Address *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
          />
          <textarea
            rows="5"
            placeholder="Message *"
            value={message}
            onChange={(e) => setComment(e.target.value)}
            className="w-full px-4 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-300 transition"
          ></textarea>
          <button
            onClick={handleSubmit}
            className="w-full bg-blue-800 text-white py-3 rounded-md font-semibold hover:bg-blue-900 transition transform active:scale-95"
          >
            Submit
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default ContactUs;
