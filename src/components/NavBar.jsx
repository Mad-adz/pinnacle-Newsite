import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { pinnacleLogo } from "../assets/images";
import { LuMenu, LuX, LuChevronDown } from "react-icons/lu";
const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    {
      label: "Services",
      path: "/services",
      subMenus: [
        { label: "Service 1", path: "/service1" },
        { label: "Service 2", path: "/service2" },
      ],
    },
    { label: "Contact", path: "/contact" },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <div>
      <header className="h-20 w-full fixed inset-0 flex items-center z-50">
        <div className="container">
          <nav className="w-full flex items-center justify-between px-2 md:px-4">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <img
                  src={pinnacleLogo}
                  alt="Spin Drive Logo"
                  className="w-36"
                />
              </Link>
            </div>

            <div>
              <ul className="flex items-center gap-6 ">
                <li className="px-4 py-8">
                  <NavLink to="/">Home</NavLink>
                </li>
                <li className="px-4 py-8">
                  <NavLink to="/about">About</NavLink>
                </li>
                <li className="relative flex items-center space-x-1 list-none group/link cursor-pointer px-4 py-8">
                  <span>Services</span>
                  <LuChevronDown className="text-xl group-hover/link:rotate-180 duration-200" />
                  <ul className="absolute bg-sky-100 top-[82px] left-0 hidden z-10 group-hover/link:block">
                    <li className="px-6 py-3">
                      <NavLink to="/s1">Services1</NavLink>
                    </li>

                    <li className="px-6 py-3">
                      <NavLink to="/s2">Services2</NavLink>
                    </li>

                    <li className="px-6 py-3">
                      <NavLink to="/s3">Services3</NavLink>
                    </li>
                  </ul>
                </li>
                <li className="px-4 py-8">
                  <NavLink to="/contact">Contact</NavLink>
                </li>
              </ul>
            </div>

            <div className="flex md:hidden">
              <button
                onClick={toggleMenu}
                className="rounded-md p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {isMenuOpen ? (
                  <LuX className="text-2xl" />
                ) : (
                  <LuMenu className="text-2xl" />
                )}
              </button>
            </div>
          </nav>
        </div>
      </header>
    </div>
  );
};

export default NavBar;
