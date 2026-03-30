import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { logo } from "../assets/images";
import { DesktopNav, MobileNav } from ".";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`h-20 w-full fixed inset-0 flex items-center z-50 ${
          isScrolled ? "bg-white shadow-md transition-colors" : "bg-transparent"
        }`}
      >
        <div className="container">
          <nav className="w-full flex items-center justify-between px-2 md:px-4">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <img src={logo} alt="Spin Drive Logo" className="w-20" />
                <h3
                  className={`text-lg font-bold uppercase ${
                    isScrolled ? "text-black" : "text-white"
                  }`}
                >
                  Pinnacle
                </h3>
              </Link>
            </div>

            <div className="lg:hidden">
              <MobileNav isScrolled={isScrolled} />
            </div>
            <div className="hidden md:block">
              <DesktopNav isScrolled={isScrolled} />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
