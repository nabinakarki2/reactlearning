import React, { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { FaRegUserCircle } from "react-icons/fa";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const handleOpen = () => {
        setOpen(!open);
    };
    return (
        <nav className="flex   h-20 w-full justify-evenly items-center bg-white shadow-2xl">
            <div className="flex justify-evenly items-center w-full  ">
                <div className="flex gap-2 ">
                    <img
                        src=" https://hamrocsit.com/wp-content/themes/tucsitnotes/assets/images/new/logo.svg"
                        alt="Hamro CSIT Logo"
                    />
                    <span className="font-semibold text-xl">Hamro </span>
                    <span className="text-xl font-light">CSIT</span>
                </div>
                <div className="hidden lg:block">
                    <ul className="flex items-center gap-8  font-light">
                        <li className="relative   hover:text-cyan-500">
                            <a href="#">Course</a>
                            <span className="absolute -top-3 left-1/4 text-xs font-bold text-red-600">
                                New
                            </span>
                        </li>
                        <li className=" hover:text-cyan-500">
                            <a href="#">Entrance</a>
                        </li>
                        <li className="hover:text-cyan-500">
                            <a href="#">Semester</a>
                        </li>
                        <li className=" hover:text-cyan-500">
                            <a href="#">Question</a>
                        </li>
                        <li className="relative   hover:text-cyan-500">
                            <a href="#">Subscription</a>
                            <span className="absolute -top-3 left-1/12  text-xs font-bold text-red-600">
                                Automated
                            </span>
                        </li>
                        <li className="hover:text-cyan-500">
                            <a href="#">Notices</a>
                        </li>
                        <li className=" hover:text-cyan-500">
                            <a href="#">Articles</a>
                        </li>
                        <li className=" hover:text-cyan-500">
                            <a href="#">Help</a>
                        </li>
                    </ul>
                </div>

                <IoIosSearch size={25} className=" hover:text-cyan-500" />
                <button className="flex items-center bg-[#20c997] p-1.5 rounded-2xl h-10 w-32 justify-center">
                    <FaRegUserCircle size={20} /> Account
                </button>
                <RxHamburgerMenu
                    size={25}
                    className="lg:hidden cursor-pointer"
                    onClick={handleOpen}
                />
            </div>
            {open && (
                <div className="absolute top-20 left-1 w-full  block lg:hidden">

                    <ul className="flex flex-col font-light gap-6 p-6  bg-gray-300  text-2xl  ">
                        <li>
                            <a href="#">Course</a>
                        </li>
                        <li>
                            <a href="#">Entrance</a>
                        </li>
                        <li>
                            <a href="#">Semester</a>
                        </li>
                        <li>
                            <a href="#">Question</a>
                        </li>
                        <li>
                            <a href="#">Subscription</a>
                        </li>
                        <li>
                            <a href="#">Notices</a>
                        </li>
                        <li>
                            <a href="#">Articles</a>
                        </li>
                        <li>
                            <a href="#">Help</a>
                        </li>
                    </ul>
                </div>
            )}
        </nav>
    );
};

export default Navbar;