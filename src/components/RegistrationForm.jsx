import React, { useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import axios from "axios";
import { z } from "zod";

const RegistrationForm = () => {
    const API = import.meta.env.VITE_API_URL;
    console.log(API, "our API")
    const schema = z.object({
        firstname: z.string().min(3, "Firstname must be at least 3 characters"),
        lastname: z.string().min(3, "Lastname must be at least 3 characters"),
        fathername: z.string().min(3, "Father name must be at least 3 characters"),
        email: z.string().email("Invalid email address"),
        password: z.string().min(5, "password should be five")

    });
    const [error, setError] = useState({})
    const [form, setForm] = useState({
        firstname: "",
        lastname: "",
        fathername: "",
        dateofbirth: "",
        mobileno: "",
        email: "",
        password: "",
        gender: "",
        course: "CSIT",
        address: "",
    });
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value,
        });

        setError({
            ...error,
            [name]: "",
        });
    };



    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = schema.safeParse(form)
        if (!result.success) {
            const fieldError = {}
            result.error.issues.forEach((issue) => {
                fieldError[issue.path[0]] = issue.message
            })

            setError(fieldError)
            return;
        }
        await axios.post(
            `${API}/users`,
            form
        );


        toast.success("Data added")
        window.location.reload()

        setForm({
            firstname: "",
            lastname: "",
            fathername: "",
            dateofbirth: "",
            mobileno: "",
            email: "",
            password: "",
            gender: "",
            course: "CSIT",
            address: "",

        })
    }
    return (
        <div className="min-h-screen flex justify-center font-medium  ">
            <ToastContainer />
            <div className="w-full max-w-xl  shadow-lg rounded-lg p-8 ">
                <h1 className="text-2xl font-bold text-center underline mb-6">
                    Student Registration Form
                </h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className=" flex  gap-2">
                        <label htmlFor="studentname" className="block mb-1">
                            Student Name :
                        </label>
                        <input
                            type="text"
                            name="firstname"
                            value={form.firstname}
                            placeholder="FirstName"
                            onChange={handleChange}
                            className="w-1/4 border text-center font-light"
                        />     {error.firstname && <p className="text-red-500 text-[10px]  font-normal  ">{error.firstname}</p>}
                        <input
                            type="text"
                            name="lastname"
                            value={form.lastname}
                            placeholder="LastName"
                            onChange={handleChange}
                            className="w-1/4 border text-center font-light"
                        />    {error.lastname && <p className="text-red-500 text-[10px]  font-normal  ">{error.lastname}</p>}
                    </div>
                    <div>
                        <label htmlFor="fathername" className="block mb-1">
                            Father's Name :
                        </label>
                        <input
                            type="text"
                            name="fathername"
                            value={form.fathername}
                            onChange={handleChange}
                            className="w-96 border"
                        />    {error.fathername && <p className="text-red-500 text-[10px] font-normal ">{error.fathername}</p>}
                    </div>
                    <div>
                        <label htmlFor="date of birth" className="block mb-1">
                            Date of birth :
                        </label>
                        <input
                            type="date"
                            name="dateofbirth"
                            value={form.dateofbirth}
                            onChange={handleChange}
                            className="w-96 border"
                        />
                    </div>
                    <div>
                        <label htmlFor="mobileno" className="block mb-1">
                            Mobile No. :
                        </label>
                        <input
                            type="text"
                            name="mobileno"
                            value={form.mobileno}
                            onChange={handleChange}
                            className="w-96 border"
                        />
                    </div>
                    <div>
                        <label htmlFor="email" className="block mb-1">
                            Email id :
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            className="w-96 border"
                        />
                    </div>
                    <div>
                        <label className="block mb-1">Password : </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            className="w-96 border"
                        />{error.password && <p className="text-red-500 text-[10px]  font-normal  ">{error.password}</p>}
                    </div>
                    <div className="flex gap-4">
                        <label>Gender : </label>
                        <input
                            type="radio"
                            name="gender"
                            value="Male"
                            checked={form.gender === "Male"}
                            onChange={handleChange}
                        />
                        Male
                        <input
                            type="radio"
                            name="gender"
                            value="Female"
                            checked={form.gender === "Female"}
                            onChange={handleChange}
                        />
                        Female
                    </div>
                    <div>
                        <label htmlFor="course" className="block mb-1">
                            Course :
                        </label>
                        <select
                            name="course"
                            value={form.course}
                            onChange={handleChange}
                            className="w-96 border"
                        >
                            <option value="CSIT">CSIT</option>
                            <option value="BCA">BCA</option>
                            <option value="BIT">BIT</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="address" className="block mb-1">
                            Address :
                        </label>
                        <input
                            type="text"
                            name="address"
                            value={form.address}
                            onChange={handleChange}
                            className="w-96 border"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-96 rounded-2xl bg-blue-700 text-white py-2 hover:bg-blue-800 mt-2"
                    >
                        Register
                    </button>
                </form>
            </div>
        </div>
    );
}


export default RegistrationForm;