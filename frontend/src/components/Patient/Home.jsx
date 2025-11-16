import banner from "../../assets/hero.png";
import service from "../../assets/services.png";
import human1 from "../../assets/human1.jpg";
import human4 from "../../assets/human4.jpg";
import human6 from "../../assets/human6.jpg";
import doct1 from "../../assets/doct1.jpg";
import doct2 from "../../assets/doct2.jpg";
import doct3 from "../../assets/doct3.jpg";
import doct4 from "../../assets/doct4.jpg";
import doct5 from "../../assets/doct5.jpg";
import feedback from "../../assets/feedback.png";
import review from "../../assets/review.jpg";
import Footer from '../Shared/Footer';
import { motion } from "framer-motion";
import { useInView } from 'react-intersection-observer';
import axios from "axios";
import { useState } from "react";
import Swal from "sweetalert2";

function Home() {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
    const [email, setEmail] = useState("");

    const handleNewsletter = async (e) => {
        e.preventDefault();
        await axios.post("https://hmsmern.onrender.com/admin/new-letter", { email })
            .then(() => {
                Swal.fire({
                    title: "Success",
                    icon: "success",
                    confirmButtonText: "OK",
                    text: "Thanks For Subscribing The Newsletter!",
                });
            })
            .catch(() => {
                Swal.fire({
                    title: "Error",
                    icon: "error",
                    confirmButtonText: "OK",
                    text: "Failed!",
                });
            });
    };

    // Specialist list with alternating colors
    const specialists = [
        { name: "Dr.Rahul Singh", role: "Surgeon", img: human1, bg: "#d0e8ff" },
        { name: "Dr.Ramesh Chand", role: "Surgeon", img: doct1, bg: "#d0e8ff" },
        { name: "Dr.Maxwell Honda", role: "Surgeon", img: doct3, bg: "#d0e8ff" },
        { name: "Dr.Selena Gomez", role: "Surgeon", img: human4, bg: "#d0e8ff" },
        { name: "Dr.Victor Suresh", role: "Surgeon", img: doct2, bg: "#d0e8ff" },
        { name: "Dr.Mahesh Dalla", role: "Surgeon", img: human6, bg: "#d0e8ff" },
        { name: "Dr.Sasuke Uchiha", role: "Surgeon", img: doct4, bg: "#d0e8ff" },
        { name: "Dr.Miku Uzumaki", role: "Surgeon", img: doct5, bg: "#d0e8ff" },
    ];

    return (
        <div className="bg-white">

            {/* Hero Section */}
            <section>
                <div className='flex flex-col lg:flex-row h-screen w-screen justify-center items-center max-w-7xl m-auto'>
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: inView ? 1 : 0 }}
                        transition={{ duration: 1.5 }}
                        whileInView={{ opacity: 1 }}
                        className='flex flex-col justify-center text-center lg:text-left'
                    >
                        <p className='text-3xl font-semibold text-[#2C3E50]'>The Power to Heal</p>
                        <p className='text-lg text-[#34495E]'>
                            To Undertake Specialized And holistic healthcare services of world standard and to provide them to all sections....
                        </p>
                    </motion.div>
                    <motion.div
                        ref={ref}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : 50 }}
                        transition={{ duration: 1.5 }}
                        whileInView={{ opacity: 1 }}
                        className='w-full md:w-[80%] lg:w-[100%]'
                    >
                        <img src={banner} alt="hero" className='h-[400px] shadow-lg shadow-gray-400' />
                    </motion.div>
                </div>
            </section>

            {/* Why Choose Us Section */}
            <motion.section>
                <div className='w-full h-full flex flex-col justify-center items-center py-16'>
                    <p className='font-semibold text-3xl text-[#2C3E50]'>Why Choose Us?</p>
                    <div className='flex flex-col md:flex-row justify-center items-center mt-8 gap-8'>
                        <div className='w-[350px] h-[350px] flex flex-col justify-evenly'>
                            <div className='flex flex-col gap-4'>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-white w-12 rounded-full p-1'>
                                        <svg className="size-10" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="green">
                                            <path d="M8 3V5H6V9C6 11.2091 7.79086 13 10 13C12.2091 13 14 11.2091 14 9V5H12V3H15C15.5523 3 16 3.44772 16 4V9C16 11.9727 13.8381 14.4405 11.0008 14.9169L11 16.5C11 18.433 12.567 20 14.5 20C15.9973 20 17.275 19.0598 17.7749 17.7375C16.7283 17.27 16 16.2201 16 15C16 13.3431 17.3431 12 19 12C20.6569 12 22 13.3431 22 15C22 16.3711 21.0802 17.5274 19.824 17.8854C19.2102 20.252 17.0592 22 14.5 22C11.4624 22 9 19.5376 9 16.5L9.00019 14.9171C6.16238 14.4411 4 11.9731 4 9V4C4 3.44772 4.44772 3 5 3H8Z"></path>
                                        </svg>
                                    </div>
                                    <p className='text-xl font-semibold'>Best Doctors</p>
                                </div>
                                <p className='text-sm text-[#34495E]'>
                                    Great doctors demonstrate professionalism through their ethical conduct, reliability, punctuality, and accountability
                                </p>
                            </div>

                            <div className='flex flex-col gap-4 mt-6'>
                                <div className='flex gap-2 items-center'>
                                    <div className='bg-white w-12 rounded-full p-1'>
                                        <svg className='size-10' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="green">
                                            <path d="M13.1962 2.26797L16.4462 7.89714C16.7223 8.37543 16.5584 8.98702 16.0801 9.26316L14.7806 10.0123L15.7811 11.7452L14.049 12.7452L13.0485 11.0123L11.75 11.7632C11.2717 12.0393 10.6601 11.8754 10.384 11.3971L8.5462 8.21466C6.49383 8.83736 5 10.7442 5 13C5 13.6254 5.1148 14.2239 5.32447 14.7757C6.0992 14.284 7.01643 14 8 14C9.68408 14 11.1737 14.8326 12.0797 16.1086L19.7681 11.6704L20.7681 13.4025L12.8898 17.951C12.962 18.2893 13 18.6402 13 19C13 19.3427 12.9655 19.6774 12.8999 20.0007L21 20V22L4.00054 22.0012C3.3723 21.1654 3 20.1262 3 19C3 17.9928 3.29782 17.0551 3.81021 16.2703C3.29276 15.2948 3 14.1816 3 13C3 10.0047 4.88131 7.44881 7.52677 6.44948L7.13397 5.76797C6.58169 4.81139 6.90944 3.58821 7.86603 3.03592L10.4641 1.53592C11.4207 0.983638 12.6439 1.31139 13.1962 2.26797Z"></path>
                                        </svg>
                                    </div>
                                    <p className='text-xl font-semibold'>Better Research</p>
                                </div>
                                <p className='text-sm text-[#34495E]'>
                                    Quality in clinical research may be defined as compliance with requirements together with credibility and reliability of the data obtained.
                                </p>
                            </div>
                        </div>
                        <div className='hidden md:block'>
                            <img src={service} alt="services" className='h-[400px]' />
                        </div>
                        {/* Add more items if needed */}
                    </div>
                </div>
            </motion.section>

            {/* Specialist Section */}
            <motion.section>
                <div className='h-full max-w-7xl flex flex-col m-auto justify-center items-center overflow-auto'>
                    <p className='font-semibold text-3xl pt-16 text-[#2C3E50]'>Meet Our Specialist</p>
                    <div className='flex flex-wrap gap-6 justify-center mt-8'>
                        {specialists.map((doc, index) => (
                            <div key={index} className={`w-[270px] h-[300px] rounded-lg shadow flex justify-center`} style={{ backgroundColor: doc.bg }}>
                                <div className="flex flex-col items-center justify-center p-4">
                                    <img className="w-24 h-24 mb-3 rounded-full shadow-lg" src={doc.img} alt={doc.name}/>
                                    <h5 className="mb-1 text-xl font-medium text-black">{doc.name}</h5>
                                    <span className="text-sm text-black">{doc.role}</span>
                                    <a href="/appointment" className="mt-4 inline-flex px-4 py-2 text-sm font-semibold text-black bg-white border border-gray-300 rounded-lg hover:bg-gray-100">
                                        Book Appointment
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.section>

            {/* Feedback Section */}
            <section className='py-16'>
                <div className='max-w-7xl m-auto flex flex-col justify-center gap-8 items-center'>
                    <motion.div ref={ref} initial={{ opacity: 0 }} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 1.5 }} whileInView={{ opacity: 1 }} className='flex flex-col justify-center items-center'>
                        <p className='text-3xl font-semibold text-[#2C3E50]'>Our Patients Feedback About Us</p>
                        <p className='text-sm text-center text-[#34495E]'>A hospital is a healthcare institution providing patient treatment with specialized health science and auxiliary healthcare staff and medical equipment.</p>
                    </motion.div>
                    <motion.div ref={ref} initial={{ opacity: 0}} animate={{ opacity: inView ? 1 : 0 }} transition={{ duration: 1.5 }} whileInView={{ opacity: 1 }} className='flex items-center gap-4 flex-col md:flex-row'>
                        <img className='h-[300px] hidden md:block' src={feedback} alt="" />
                        <div className='flex flex-col items-start py-5 p-5 w-[450px] shadow-xl bg-[#ffd0e0] rounded-lg'>
                            <div className='flex justify-center items-center'>
                                <img src={review} className='h-[90px] w-[110px] rounded-full' alt="profile" />
                                <div className='flex flex-col justify-center items-center ps-3'>
                                    <p className='font-semibold'>Ms. Ariana Grande</p>
                                </div>
                            </div>
                            <div className='mt-4'>
                                <p>I have visited many hospitals but MedConnect has to be one of the finest anywhere in the world.</p>
                                <p>From the International desk to the private executive room, service and hospitality has been excellent.</p>
                                <p>I would highly recommend MedConnect to all. Once again many thanks for your help.</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className='py-16'>
                <div className='max-w-7xl m-auto px-4'>
                    <motion.div ref={ref} initial={{ opacity: 0, x: -50 }} animate={{ opacity: inView ? 1 : 0, x: inView ? 0 : -50 }} transition={{ duration: 1.5 }} whileInView={{ opacity: 1 }} className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
                        <div className="w-full lg:w-1/2">
                            <h2 className="text-3xl font-bold text-[#2C3E50]">Sign up for our weekly newsletter</h2>
                            <p className="mt-4 text-[#34495E]">Be sure to check out and subscribe to the newsletters of HMS to stay updated about the developments in healthcare field.</p>
                        </div>
                        <div className="w-full lg:w-1/2">
                            <form className="flex flex-col md:flex-row gap-4">
                                <input
                                    className="flex h-10 w-full rounded-md border border-gray-300 px-3 py-2 text-sm placeholder:text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-300"
                                    type="email"
                                    placeholder="Email"
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <button
                                    type="button"
                                    onClick={handleNewsletter}
                                    className="w-full md:w-auto rounded-md bg-[#2C3E50] px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-[#34495E]"
                                >
                                    Subscribe
                                </button>
                            </form>
                            <p className="mt-2 text-sm text-gray-600">
                                By signing up, you agree to our terms of service and privacy policy.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}

export default Home;
