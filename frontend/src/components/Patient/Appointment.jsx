import React, { useEffect, useState } from "react";
import Navbar from "../Shared/Navbar";
import appoint from "../../assets/appoint.png";
import axios from "axios";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import { useInView } from 'react-intersection-observer';

function Appointment() {
  const [doctors, setDoctors] = useState([]);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [appointment, setAppointment] = useState({
    patient: "",
    phone: "",
    appointmentDate: "",
    date: new Date(),
    time: "",
    doctor: "",
    reason: "",
    email: "",
    city: "",
  });

  useEffect(() => {
    const fetchDoctors = async () => {
      const res = await axios.get("https://hmsmern.onrender.com/doctor/get-doctors");
      setDoctors(res.data);
    };
    fetchDoctors();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios
      .post(`https://hmsmern.onrender.com/appointment/add-appointment`, appointment)
      .then(() => {
        Swal.fire({
          title: "Success",
          icon: "success",
          confirmButtonText: "Ok",
          text: "Appointment Request Sent Successfully!",
        });
      })
      .catch(() => {
        Swal.fire({
          title: "Error",
          icon: "error",
          confirmButtonText: "Ok",
          text: "Error Sending Appointment Request! Please Try Again!",
        });
      });
  };

  return (
    <motion.section className="bg-white min-h-screen">
      <Navbar />
      <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-around px-4 py-10 gap-8 lg:gap-16">

        {/* Image */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }}
          transition={{ duration: 1.5 }}
          className="w-full lg:w-1/2 flex justify-center"
        >
          <img
            src={appoint}
            alt="nurse"
            className="w-full max-w-sm lg:max-w-md h-auto rounded-lg object-contain"
          />
        </motion.div>

        {/* Form */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
          transition={{ duration: 1.5 }}
          className="w-full lg:w-1/2 bg-blue-100 p-6 lg:p-10 rounded-xl shadow-lg"
        >
          <form className="flex flex-col gap-4">
            <h2 className="text-2xl font-semibold mb-4 text-center">Book Appointment</h2>

            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full h-12 rounded-md border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setAppointment({ ...appointment, patient: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full h-12 rounded-md border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setAppointment({ ...appointment, phone: e.target.value })}
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="date"
                className="w-full h-12 rounded-md border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setAppointment({ ...appointment, appointmentDate: e.target.value })}
              />
              <input
                type="time"
                className="w-full h-12 rounded-md border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setAppointment({ ...appointment, time: e.target.value })}
              />
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <select
                className="w-full h-12 rounded-md border border-gray-300 px-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setAppointment({ ...appointment, doctor: e.target.value })}
              >
                <option value="">Choose your Consultant</option>
                {doctors.map((doctor) => (
                  <option key={doctor._id} value={doctor.name}>
                    {doctor.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="City"
                className="w-full h-12 rounded-md border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
                onChange={(e) => setAppointment({ ...appointment, city: e.target.value })}
              />
            </div>

            <textarea
              placeholder="Reason for Appointment"
              rows="4"
              className="w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setAppointment({ ...appointment, reason: e.target.value })}
            ></textarea>

            <input
              type="email"
              placeholder="Email"
              className="w-full h-12 rounded-md border border-gray-300 px-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
              onChange={(e) => setAppointment({ ...appointment, email: e.target.value })}
            />

            <button
              type="submit"
              onClick={handleSubmit}
              className="w-full h-12 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition-colors"
            >
              Submit
            </button>
          </form>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Appointment;
