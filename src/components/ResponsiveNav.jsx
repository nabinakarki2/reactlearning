import React, { useState } from "react";

const ResponsiveNav = () => {
    const [open, setOpen] = useState(false);

    return (
        <nav className="bg-gray-500 text-white p-4">
            <div className="flex justify-between items-center">
                <h1 className="text-xl font-bold">Logo</h1>

                {/* Hamburger Icon */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>

                {/* Desktop Menu */}
                <ul className="hidden md:flex gap-6">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Task</a></li>
                    <li><a href="#">About</a></li>
                </ul>
            </div>

            {/* Mobile Menu */}
            {open && (
                <ul className="flex flex-col gap-4 mt-4 md:hidden">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Task</a></li>
                    <li><a href="#">About</a></li>
                </ul>
            )}
        </nav>
    );
};

export default ResponsiveNav;
