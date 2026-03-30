import React from "react";
import { footerLinks } from "../data/constants";
import { Link } from "react-router-dom";
import { logo } from "../assets/images";

const Footer = () => {
  return (
    <>
      <footer className="bg-slate-900 text-white py-10">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Logo Section */}
            <div className="col-span-1 md:col-span-4">
              <div className="flex items-center gap-2 mb-4">
                <Link to="/">
                  <img src={logo} className="w-16" alt="Pinnacle" />
                </Link>
                <h3 className="text-lg font-semibold uppercase">Pinnacle</h3>
              </div>

              <p>
                Pinnacle offers expert real estate finance services helping you
                invest, buy, sell, rent, and manage property with confidence.
              </p>
            </div>

            {/* Footer Links Section */}
            <div className="col-span-1 md:col-span-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {footerLinks.map((section ) => (
                  <div key={section.id}>
                    <h3 className="text-md font-semibold mb-4">
                      {section.title}
                    </h3>
                    {section.title === "Follow Us" ? (
                      <ul className="flex gap-4">
                        {section.links.map((link) => {
                          const Icon = link.Icon;
                          return (
                            <li key={link.id}>
                              <a
                                href={link.path || "#"}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-300 hover:text-white text-xl"
                              >
                                {Icon && <Icon />}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <ul className="space-y-2">
                        {section.links.map((link) => (
                          <li key={link.id}>
                            <Link
                              to={link.path}
                              className="text-gray-300 hover:text-white"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
            © 2025 Pinnacle. All rights reserved. Made by Madadz.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
