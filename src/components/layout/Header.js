import React from "react";
import Link from "next/link";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../public/assets/css/main.css";
import UserStatus from "../UserStatus";

const Header = () => {
  return (
    <header
      id="header"
      className="fixed top-0 left-0 z-50 flex flex-col w-full h-auto xl:w-64 xl:h-screen bg-[#040b14] text-[#a8a9b3] border-r border-[#1e293b] select-none"
    >
      {/* Mobile Bar */}
      <div className="xl:hidden p-4 flex justify-between items-center bg-[#040b14] border-b border-[#1e293b]">
        <span className="text-white font-semibold tracking-wider uppercase">
          Alex Smith
        </span>
        <i className="bi bi-list text-2xl text-white"></i>
      </div>

      {/* Profile Section */}
      <div className="hidden xl:flex flex-col items-center pt-10 pb-6 px-6">
        <div className="w-28 h-28 rounded-full p-1 border-2 border-[#2c2f3f] mb-4 overflow-hidden">
          <img
            src="/assets/img/my-profile-img.jpg"
            alt="Profile"
            className="w-full h-full rounded-full object-cover"
          />
        </div>

        <Link href="/" className="text-center">
          <h1 className="text-xl font-semibold tracking-wide text-white hover:text-ip-primary transition-colors">
            Alex Smith
          </h1>
        </Link>

        <UserStatus />

        {/* Social Links */}
        <div className="flex items-center gap-2 mt-4">
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#212431] text-white hover:bg-ip-primary transition-all text-sm"
          >
            <i className="bi bi-twitter-x"></i>
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#212431] text-white hover:bg-ip-primary transition-all text-sm"
          >
            <i className="bi bi-facebook"></i>
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#212431] text-white hover:bg-ip-primary transition-all text-sm"
          >
            <i className="bi bi-instagram"></i>
          </a>
          <a
            href="#"
            className="w-9 h-9 flex items-center justify-center rounded-full bg-[#212431] text-white hover:bg-ip-primary transition-all text-sm"
          >
            <i className="bi bi-linkedin"></i>
          </a>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav id="navmenu" className="w-full py-6 px-4">
        <ul className="flex flex-row xl:flex-col justify-around xl:justify-start gap-1 text-md font-normal">
          <li>
            <Link
              href="#hero"
              className="flex items-center gap-4 px-4 py-3 text-white hover:border-b-amber-50 group"
            >
              <i className="bi bi-house text-xl"></i>
              <span className="hidden xl:inline">Home</span>
            </Link>
          </li>
          <li>
            <Link
              href="#about"
              className="flex items-center gap-4 px-4 py-3  hover:text-ip-primary transition-colors group"
            >
              <i className="bi bi-person text-xl "></i>
              <span className="hidden xl:inline">About</span>
            </Link>
          </li>
          <li>
            <Link
              href="#resume"
              className="flex items-center gap-4 px-4 py-3 text-[#a8a9b3] hover:text-ip-primary transition-colors group"
            >
              <i className="bi bi-file-earmark-text text-xl text-[#a8a9b3]"></i>
              <span className="hidden xl:inline">Resume</span>
            </Link>
          </li>
          <li>
            <Link
              href="#portfolio"
              className="flex items-center gap-4 px-4 py-3 text-[#a8a9b3] hover:text-ip-primary transition-colors group"
            >
              <i className="bi bi-images text-xl text-[#a8a9b3]"></i>
              <span className="hidden xl:inline">Portfolio</span>
            </Link>
          </li>
          <li>
            <Link
              href="#contact"
              className="flex items-center gap-4 px-4 py-3 text-[#a8a9b3] hover:text-ip-primary transition-colors group"
            >
              <i className="bi bi-envelope text-xl text-[#a8a9b3]"></i>
              <span className="hidden xl:inline">Contact</span>
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
