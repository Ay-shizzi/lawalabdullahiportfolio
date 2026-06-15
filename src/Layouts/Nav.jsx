import React, { useState } from "react";
import { Link } from "react-scroll";
import emailjs from "@emailjs/browser";
import myLogo from "../assets/mylogo.png";
import { FaTimes } from "react-icons/fa";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Export function to open modal from outside
export const navbarInstance = { openModal: null };

function Nav() {
  const [hireMeClick, setHireMeClick] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    title: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  // Expose openModal to global instance
  React.useEffect(() => {
    navbarInstance.openModal = () => {
      setHireMeClick(true);
      setIsModalOpen(true);
      setStatus("idle");
    };
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async () => {
    const { name, email, title, message } = formData;

    if (!name || !email || !title || !message) {
      setStatus("error");
      return;
    }

    setStatus("loading");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        { name, email, title, message },
        PUBLIC_KEY,
      );
      setStatus("success");
      setFormData({ name: "", email: "", title: "", message: "" });
      setTimeout(() => {
        setStatus("idle");
        setHireMeClick(false);
        setIsModalOpen(false);
      }, 2500);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setHireMeClick(true);
    setStatus("idle");
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <nav className="fixed top-0 z-50 w-full bg-[#212428] flex justify-center items-center navbar-shadow">
        <div
          className="flex items-center bg-[#212428] max-w-7xl w-full justify-between text-stone-100 h-16 sm:h-20 px-4 sm:px-6"
          id="navbar"
        >
          <a href="/" className="flex items-center shrink-0">
            <img src={myLogo} alt="profile-img" className="w-10" />
          </a>
          <div className="flex items-center lg:order-2 gap-2 sm:gap-4">
            <button
              onClick={handleOpenModal}
              className="hidden sm:inline-block text-white bg-red-700 hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 focus:outline-none transition-colors uppercase cursor-pointer"
            >
              Contact Me
            </button>
            <button
              onClick={toggleMenu}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-lg lg:hidden hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600 transition-colors"
              aria-controls="mobile-menu-2"
              aria-expanded={isMenuOpen}
            >
              <span className="sr-only">Toggle menu</span>
              <svg
                className={`w-6 h-6 transition-transform ${isMenuOpen ? "hidden" : "block"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                  clipRule="evenodd"
                ></path>
              </svg>
              <svg
                className={`w-6 h-6 transition-transform ${isMenuOpen ? "block" : "hidden"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </button>
          </div>

          {/* Contact Form Modal */}
          <div
            className={`${
              hireMeClick ? "opacity-100" : "invisible opacity-0"
            }  z-999 w-4/5 h-4/5 transition-all flex ease-out duration-200 flex-col justify-center items-center rounded-2xl fixed btn-shadow`}
            style={{
              backgroundColor: "#212428",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              WebkitOverflowScrolling: "touch",
              WebkitTransform: "translate3d(-50%, -50%, 0)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div className="w-full flex justify-end pr-5 text-xl">
              <button
                className="sm:w-8 sm:h-8 w-7 h-7 sm:text-md text-sm top-3 right-3 flex justify-center absolute items-center rounded-full cursor-pointer"
                onClick={() => {
                  setHireMeClick(false);
                  setStatus("idle");
                }}
              >
                <FaTimes className="red-text" />
              </button>
            </div>

            <div className="flex flex-col justify-evenly font-secondary items-center w-full sm:px-12 sm:pt-4 sm:pb-6 px-6 py-3">
              <label
                className="flex flex-col w-full sm:text-sm text-xs text-gray-300"
                htmlFor="name"
              >
                Full Name
                <input
                  className="text-gray-200 focus:outline-none capitalize pl-3 mt-2 bg-transparent w-full h-10 rounded-lg border border-gray-600 border-solid"
                  id="name"
                  name="name"
                  type="text"
                  placeholder="eg: John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  style={{ backgroundColor: "#212428" }}
                />
              </label>

              <label
                className="sm:mt-4 mt-3 flex flex-col w-full sm:text-sm text-xs text-gray-300"
                htmlFor="email"
              >
                Email
                <input
                  className="text-gray-200 focus:outline-none pl-3 mt-2 bg-transparent w-full h-10 rounded-lg border border-gray-600 border-solid"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Eg: johndoe@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ backgroundColor: "#212428" }}
                />
              </label>

              <label
                className="text-gray-300 sm:mt-4 mt-3 flex flex-col w-full sm:text-sm text-xs"
                htmlFor="title"
              >
                Subject
                <input
                  placeholder="eg: Website Development"
                  className="text-gray-200 focus:outline-none capitalize pl-2 mt-3 bg-transparent w-full h-10 rounded-lg border border-gray-600 border-solid"
                  id="title"
                  name="title"
                  type="text"
                  value={formData.title}
                  onChange={handleChange}
                  style={{ backgroundColor: "#212428" }}
                />
              </label>

              <label
                className="sm:mt-4 mt-3 flex flex-col w-full font-secondary sm:text-sm text-xs text-gray-300"
                htmlFor="message"
              >
                What Service Do You Want?
                <textarea
                  className="text-gray-200 focus:outline-none capitalize pl-3 pt-3 mt-2 bg-transparent w-full rounded-lg border border-gray-600 border-solid"
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="eg: I want you to develop a landing page for my new product. I want it to be modern, fast, and responsive."
                  value={formData.message}
                  onChange={handleChange}
                  style={{ backgroundColor: "#212428" }}
                ></textarea>
              </label>

              {/* Status messages */}
              {status === "success" && (
                <p className="mt-3 text-green-400 text-xs sm:text-sm font-medium">
                  ✅ Message sent successfully!
                </p>
              )}
              {status === "error" && (
                <p className="mt-3 text-red-400 text-xs sm:text-sm font-medium">
                  ❌ Please fill in all fields and try again.
                </p>
              )}
            </div>

            <div className="flex justify-end items-end w-full absolute bottom-0 pr-6 pb-3 pt-2">
              <button
                onClick={handleSubmit}
                disabled={status === "loading"}
                className="text-red-600 sm:w-28 w-20 rounded-md text-xs py-2 shadow-lg bg-white ml-5 mr-3 sm:ml-8 sm:mr-6 sm:font-semibold sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "SENDING..." : "SUBMIT"}
              </button>
            </div>
          </div>

          <div
            className={`absolute top-16 sm:top-20 left-0 right-0 bg-[#212428] lg:relative lg:top-0 lg:flex lg:w-auto lg:order-1 lg:bg-transparent transition-all duration-300 ${
              isMenuOpen ? "block" : "hidden lg:flex"
            }`}
            id="mobile-menu-2"
          >
            <ul className="flex flex-col lg:flex-row lg:space-x-8 py-4 sm:py-0 font-secondary text-sm">
              <li>
                <Link
                  to="home"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  activeClass="active"
                  className="block py-3 px-4 sm:px-0 sm:py-2 text-white bg-red-700 rounded lg:bg-transparent lg:hover:text-red-400 lg:p-0 transition-colors uppercase cursor-pointer active:bg-red-400 active:text-white active:border-red-400 active:hover:bg-red-500"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="features"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  activeClass="active"
                  className="block py-3 px-4 sm:px-0 sm:py-2 text-stone-100 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-red-400 lg:p-0 transition-colors uppercase cursor-pointer active:bg-red-400 active:text-white active:border-red-400 active:hover:bg-red-500"
                >
                  features
                </Link>
              </li>

              <li>
                <Link
                  to="portfolio"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  activeClass="active"
                  className="block py-3 px-4 sm:px-0 sm:py-2 text-stone-100 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-red-400 lg:p-0 transition-colors uppercase cursor-pointer active:bg-red-400 active:text-white active:border-red-400 active:hover:bg-red-500"
                >
                  portfolio
                </Link>
              </li>
              <li>
                <Link
                  to="resume"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  activeClass="active"
                  className="block py-3 px-4 sm:px-0 sm:py-2 text-stone-100 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-red-400 lg:p-0 transition-colors uppercase cursor-pointer active:bg-red-400 active:text-white active:border-red-400 active:hover:bg-red-500"
                >
                  resume
                </Link>
              </li>
              <li>
                <Link
                  to="testimonial"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 px-4 sm:px-0 sm:py-2 text-stone-100 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-red-400 lg:p-0 transition-colors uppercase cursor-pointer"
                >
                  testimonial
                </Link>
              </li>
              <li>
                <Link
                  to="pricing"
                  smooth={true}
                  duration={500}
                  offset={-80}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 px-4 sm:px-0 sm:py-2 text-stone-100 border-b border-gray-700 hover:bg-gray-700 lg:hover:bg-transparent lg:border-0 lg:hover:text-red-400 lg:p-0 transition-colors uppercase cursor-pointer"
                >
                  services
                </Link>
              </li>
              <li className="lg:hidden">
                <button
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleOpenModal();
                  }}
                  className="block w-full py-3 px-4 text-white bg-red-700 hover:bg-red-800 rounded font-medium mt-2 text-center transition-colors uppercase cursor-pointer"
                >
                  Contact Me
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Nav;
