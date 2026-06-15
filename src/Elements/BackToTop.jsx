import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FiArrowUp } from "react-icons/fi";

const BackToTop = () => {
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setShowButton(window.scrollY > 700);
    }

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    showButton && (
      <div>
        <Link
          activeClass="active"
          to="home"
          spy={true}
          smooth={true}
          offset={-70}
          duration={500}
        >
          <button className="w-12 h-12 bg-[#333] hover:bg-[#555] text-white shadow-xl flex justify-center items-center rounded-full fixed text-xl md:bottom-12 bottom-4 z-40 sm:right-8 right-5 transition-all duration-300 opacity-100 active:scale-95">
            <FiArrowUp />
          </button>
        </Link>
      </div>
    )
  );
};

export default BackToTop;
