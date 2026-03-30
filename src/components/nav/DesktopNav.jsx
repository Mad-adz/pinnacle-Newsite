import React, { useState } from "react";
import { navLinks } from "../../data/constants.js";
import { NavLink } from "react-router-dom";
import { LuChevronDown } from "react-icons/lu";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "motion/react";
const DesktopNav = ({ isScrolled }) => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hideTimeout, setHideTimeout] = useState(null);

  const handleMouseEnter = (index) => {
    if (hideTimeout) clearTimeout(hideTimeout);
    setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => setActiveIndex(null), 500);
    setHideTimeout(timeout);
  };

  return (
    <div className="flex items-center gap-6">
      <div className="hidden md:flex items-center gap-4 transition-all">
        {navLinks.map((d, i) => (
          <div
            key={i}
            onMouseEnter={() => handleMouseEnter(i)}
            onMouseLeave={handleMouseLeave}
            className="relative group px-2 py-3 transition-all"
          >
            <NavLink to={d.path}>
              <p
                className={`flex cursor-pointer items-center gap-1 ${
                  isScrolled
                    ? "text-black group-hover:text-sky-700"
                    : "text-slate-100 group-hover:text-white"
                }`}
              >
                <span className="text-md">{d.label}</span>
                {d.subMenus && (
                  <LuChevronDown className="transition-all group-hover:rotate-180" />
                )}
              </p>
            </NavLink>

            {/* Animated submenu */}
            <AnimatePresence>
              {d.subMenus && activeIndex === i && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-16 w-auto flex flex-col gap-2 rounded-lg bg-white py-3 shadow-md z-50"
                >
                  {d.subMenus.map((ch, j) => (
                    <NavLink
                      key={j}
                      to={ch.path ?? ""}
                      className="flex cursor-pointer items-center px-6 py-1 hover:bg-gray-100"
                    >
                      <span className="whitespace-nowrap">{ch.label}</span>
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DesktopNav;

// import React from "react";
// import { navLinks } from "../../data/constants.js";
// import { NavLink } from "react-router-dom";
// import { LuChevronDown } from "react-icons/lu";

// const DesktopNav = ({isScrolled}) => {
//   return (
//     <div className="flex items-center gap-6">
//       <div className="hidden md:flex items-center gap-4 transition-all">
//         {navLinks.map((d, i) => (
//           <NavLink
//             key={i}
//             to={d.path}
//             className="relative group px-2 py-3 transition-all"
//           >
//             <p
//               className={`flex cursor-pointer items-center gap-1 ${
//                 isScrolled
//                   ? "text-black group-hover:text-sky-700"
//                   : "text-slate-100 group-hover:text-white"
//               }`}
//             >
//               <span className="text-md">{d.label}</span>
//               {d.subMenus && (
//                 <LuChevronDown className="transition-all group-hover:rotate-180" />
//               )}
//             </p>

//             {d.subMenus && (
//               <div className="absolute right-0 top-10 hidden w-auto flex-col gap-2 rounded-lg bg-white py-3 shadow-md  transition-all group-hover:flex ">
//                 {d.subMenus.map((ch, i) => (
//                   <NavLink
//                     key={i}
//                     to={ch.path ?? ""}
//                     className="flex cursor-pointer items-center px-6"
//                   >
//                     <span className="whitespace-nowrap">{ch.label}</span>
//                   </NavLink>
//                 ))}
//               </div>
//             )}
//           </NavLink>
//         ))}
//       </div>
//       <button className="hidden md:flex px-4 py-2 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 cursor-pointer">
//         Subscribe
//       </button>
//     </div>
//   );
// };

// export default DesktopNav;
