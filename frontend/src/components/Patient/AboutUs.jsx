import React, { useState } from "react";
import Navbar from "../Shared/Navbar";
import banner from "../../assets/AboutUs.jpg";
import slide1 from "../../assets/slide2.jpg";
import slide2 from "../../assets/slide3.jpg";
import slide3 from "../../assets/slide4.jpg";
import slide4 from "../../assets/slide5.jpg";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

function AboutUs() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.3,
  });

  const slideImages = [slide1, slide2, slide3, slide4];
  let [current, setCurrent] = useState(0);

  const prevSlide = () => setCurrent(current === 0 ? slideImages.length - 1 : current - 1);
  const nextSlide = () => setCurrent(current === slideImages.length - 1 ? 0 : current + 1);

  return (
    <>
      <Navbar />

      {/* Banner Section */}
      <section className="pt-[80px] bg-white relative">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 1.5 }}
          className="w-full h-[60vh] lg:h-[80vh] overflow-hidden relative"
        >
          <img
            src={banner}
            alt="banner"
            className="w-full h-full object-cover brightness-90"
          />
          <div className="absolute bottom-5 lg:bottom-16 left-5 lg:left-16 bg-blue-100 bg-opacity-90 rounded-xl py-4 px-6 shadow-lg">
            <p className="text-3xl lg:text-4xl font-bold text-blue-800">About MedConnect</p>
          </div>
        </motion.div>
      </section>

      {/* Background Section */}
      <section className="bg-white py-12 px-4 lg:px-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 1.2 }}
          className="max-w-6xl mx-auto flex flex-col gap-6"
        >
          <h2 className="text-3xl font-bold text-blue-800">Background</h2>
          <p className="text-gray-700 text-lg leading-relaxed">
            MedConnect is a quaternary care hospital network offering end-to-end healthcare services,
            right from primary to quaternary care in India and Middle-east. MedConnect Hospital is owned
            and managed by M/s MedConnect Health Care Management Limited, a public limited company
            incorporated under the Companies Act, 1956 with an objective to provide world-class
            affordable healthcare services. The company commenced operations in 1999 and has since grown
            into a leading healthcare network.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed hidden lg:block">
            Today, MedConnect stands among the top healthcare providers in India, offering state-of-the-art
            healthcare delivery systems, evidence-based medicine, advanced facilities, and quality-oriented
            practices. The group began in 2002 with its flagship quaternary-care hospital in Trivandrum and
            has expanded to major cities across Jharkhand and West Bengal, with modern facilities for all
            types of healthcare services.
          </p>
        </motion.div>
      </section>

      {/* Chairman Message Section */}
      <section className="bg-blue-50 py-12 px-4 lg:px-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 50 }}
          transition={{ duration: 1.2 }}
          className="max-w-6xl mx-auto flex flex-col gap-6"
        >
          <h2 className="text-3xl font-bold text-blue-800">Group Chairman's Message</h2>
          <p className="text-lg font-medium text-gray-800">- Dr. M.I. Sahadulla</p>
          <p className="text-gray-700 text-lg leading-relaxed">
            MedConnect has been revolutionizing healthcare delivery through its unwavering focus on quality,
            patient safety, and ethical practices. We integrate competence, compassion, technology, and
            digitalization to provide the highest standard of care to our patients across Jharkhand and
            West Bengal.
          </p>
          <p className="text-gray-700 text-lg leading-relaxed hidden lg:block">
            With a dedicated team of over 1,060 doctors and 6,000 employees, MedConnect combines holistic
            care and hospitality with a three-pronged approach of courtesy, compassion, and competence,
            ensuring every patient receives exceptional care.
          </p>
        </motion.div>
      </section>

      {/* Image Gallery Section */}
      <section className="bg-white py-12 px-4 lg:px-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 1.2 }}
          className="max-w-6xl mx-auto flex flex-col gap-6 items-center"
        >
          <h2 className="text-3xl font-bold text-blue-800 mb-6">Image Gallery</h2>
          <div className="relative w-full overflow-hidden rounded-xl shadow-lg">
            <div
              className="flex transition-transform duration-500"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {slideImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`slide-${idx}`}
                  className="w-full h-64 lg:h-96 object-cover rounded-xl"
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute top-1/2 left-4 -translate-y-1/2 bg-blue-800 bg-opacity-70 text-white p-3 rounded-full hover:bg-blue-900 transition"
            >
              &#10094;
            </button>
            <button
              onClick={nextSlide}
              className="absolute top-1/2 right-4 -translate-y-1/2 bg-blue-800 bg-opacity-70 text-white p-3 rounded-full hover:bg-blue-900 transition"
            >
              &#10095;
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}

export default AboutUs;
