import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { LuX, LuChevronDown, LuMenu } from "react-icons/lu";
import { navLinks } from "../../data/constants";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

const MobileNav = ({ isScrolled }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <>
      <motion.div
        className="fixed left-0 top-0 h-full w-full bg-white px-8"
        initial={{ x: "-100%" }}
        animate={{ x: isMenuOpen ? "0%" : "-100%" }}
      >
        <div className="h-20 flex justify-end items-center">
          <LuX onClick={toggleMenu} className="cursor-pointer text-2xl " />
        </div>

        <div className="flex flex-col text-base gap-2 transition-all mb-8">
          {navLinks.map((d, i) => (
            <DropdownMenus
              key={i}
              label={d.label}
              path={d.path}
              subMenus={d.subMenus}
              toggleMenu={toggleMenu}
            />
          ))}
        </div>

        <div className="">
          <button className="px-4 py-2 bg-sky-500 text-white hover:bg-sky-600 rounded-md">
            Subscribe
          </button>
        </div>
      </motion.div>
      <div className="md:hidden">
        <button
          onClick={toggleMenu}
          className="rounded-md p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none"
        >
          <span className="sr-only">Open main menu</span>
          {isMenuOpen ? (
            <LuX className="text-2xl" />
          ) : (
            <LuMenu
              className={`text-2xl ${isScrolled ? "text-black" : "text-white"}`}
            />
          )}
        </button>
      </div>
    </>
  );
};

const DropdownMenus = ({ label, path, subMenus, toggleMenu }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  return (
    <div className="relative">
      <div
        onClick={toggleDropdown}
        className="flex items-center justify-between px-2 py-3 cursor-pointer"
      >
        {subMenus ? (
          <span>{label}</span>
        ) : (
          <NavLink to={path} className={"block w-full"} onClick={toggleMenu}>
            {label}
          </NavLink>
        )}

        {subMenus && (
          <LuChevronDown
            className={`transition-transform ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
          />
        )}
      </div>

      {isDropdownOpen && subMenus && (
        <motion.div
          className="flex flex-col gap-1 bg-white rounded-md shadow px-4 py-2"
          initial={{ height: 0, opacity: 0, overflow: "hidden" }}
          animate={{ height: "auto", opacity: 1, overflow: "hidden" }}
          exit={{ height: 0, opacity: 0, overflow: "hidden" }}
        >
          {subMenus.map((ch, i) => (
            <NavLink
              key={i}
              to={ch.path}
              className="py-1 text-gray-600 hover:text-black"
              onClick={() => {
                setIsDropdownOpen(false);
                toggleMenu();
              }}
            >
              {ch.label}
            </NavLink>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default MobileNav;
