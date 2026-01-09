import axios from "axios";
import React, { useState, useEffect } from "react";
import { MdDeleteForever } from "react-icons/md";
import { GrUpdate } from "react-icons/gr";
import { toast } from "react-toastify";
import { email } from "zod";

const ViewCurdData = () => {
    const API = import.meta.env.VITE_API_URL
    const [datas, setData] = useState([])
    const [edit, setEdit] = useState(null)
    console.log(edit)
    const fetchData = async () => {
        const res = await axios
            .get(`${API}/users`);
        setData(res.data);
        console.log(res.data)
    }
    useEffect(() => {
        fetchData();
    }, [])
    const deleteData = async (id) => {
        const res = await axios.delete(`${API}/users/${id}`)
        fetchData()
    }
    const handleEdit = (user) => {
        setEdit(user)
    }
    const handleGenderChange = (e) => {
        setEdit({ ...edit, gender: e.target.value });
    };
    const handleUpdate = async (id) => {
        const res = await axios.put(`${API}/users/${id}`, {
            firstname: edit.firstname,
            lastname: edit.lastname,
            dateofbirth: edit.dateofbirth,
            email: edit.email,
            mobileno: edit.mobileno,
            password: edit.password,
            gender: edit.gender,
            course: edit.course,
            address: edit.address,

        })
        toast.success("Data updated")
        setEdit(null)
        fetchData()
    }
    return (
        <div>
            <h1 className="text-3xl font-bold text-center underline p-1.5 ">Student Data</h1>
            <table className="border-2 border-black w-full text-center mt-3.5">
                <thead className=" font-medium h-14">
                    <tr className=" text-black ">
                        <th className="border border-black px-2 py-1">Id</th>
                        <th className="border border-black px-2 py-1" >FirstName</th>
                        <th className="border border-black px-2 py-1" >LastName</th>
                        <th className="border border-black px-2 py-1" >Date of Birth</th>
                        <th className="border border-black px-2 py-1" >Email</th>
                        <th className="border border-black px-2 py-1" >Mobileno.</th>
                        <th className="border border-black px-2 py-1" >Password</th>
                        <th className="border border-black px-2 py-1" >Gender</th>
                        <th className="border border-black px-2 py-1" >Course</th>
                        <th className="border border-black px-2 py-1" >Address</th>
                        <th className="border border-black px-2 py-1" >Action</th>
                    </tr>
                </thead>

                <tbody>
                    {datas.map((val, i) => (
                        <tr key={i} className="">
                            <td className="border border-black px-2 py-1">{val._id}</td>

                            <td className="border border-black px-2 py-1">{val.firstname}</td>
                            <td className="border border-black px-2 py-1">{val.lastname}</td>
                            <td className="border border-black px-2 py-1">{val.dateofbirth}</td>
                            <td className="border border-black px-2 py-1">{val.email}</td>
                            <td className="border border-black px-2 py-1">{val.mobileno}</td>
                            <td className="border border-black px-2 py-1">{val.password}</td>
                            <td className="border border-black px-2 py-1">{val.gender}</td>
                            <td className="border border-black px-2 py-1">{val.course}</td>
                            <td className="border border-black px-2 py-1">{val.address}</td>
                            <td className="flex justify-center gap-3.5 border-black px-2 py-1">
                                <MdDeleteForever onClick={() => {
                                    deleteData(val._id)
                                }} size={20} />
                                <GrUpdate onClick={() => {
                                    handleEdit(val)
                                }} />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {edit && (
                <div className="min-h-screen flex justify-center font-medium  ">
                    <form > Edit Student
                        <div className=" flex  gap-2">
                            <label htmlFor="studentname" className="block mb-1">
                                Student Name :
                            </label>
                            <input
                                type="text"
                                name="firstname"

                                placeholder="FirstName"
                                value={edit.firstname}
                                onChange={(e) => {
                                    setEdit({ ...edit, firstname: e.target.value })
                                }}
                                className="w-1/4 border text-center font-light"
                            />
                            <input
                                type="text"
                                name="lastname"
                                placeholder="LastName"
                                value={edit.lastname}
                                className="w-1/4 border text-center font-light"
                                onChange={(e) => {
                                    setEdit({ ...edit, lastname: e.target.value })
                                }}
                            />
                        </div>

                        <div>
                            <label htmlFor="date of birth" className="block mb-1">
                                Date of birth :
                            </label>
                            <input
                                type="date"
                                name="dateofbirth"
                                value={edit.dateofbirth}
                                className="w-96 border"
                                onChange={(e) => {
                                    setEdit({ ...edit, dateofbirth: e.target.value })
                                }}
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block mb-1">
                                Email id :
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={edit.email}
                                className="w-96 border"
                                onChange={(e) => {
                                    setEdit({ ...edit, email: e.target.value })
                                }}
                            />
                        </div>
                        <div>
                            <label htmlFor="mobileno" className="block mb-1">
                                Mobile No. :
                            </label>
                            <input
                                type="text"
                                name="mobileno"
                                value={edit.mobileno}
                                className="w-96 border"
                                onChange={(e) => {
                                    setEdit({ ...edit, mobileno: e.target.value })
                                }}
                            />
                        </div>

                        <div>
                            <label className="block mb-1">Password : </label>
                            <input
                                type="password"
                                name="password"
                                value={edit.password}
                                className="w-96 border"
                                onChange={(e) => {
                                    setEdit({ ...edit, password: e.target.value })
                                }}
                            />
                        </div>
                        <div className="flex gap-4">
                            <label>Gender : </label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={edit.gender === 'Male'} // This determines if the button is selected
                                onChange={handleGenderChange}
                            />
                            Male
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={edit.gender === 'Female'} // This determines if the button is selected
                                onChange={handleGenderChange}
                            />
                            Female
                        </div>
                        <div>
                            <label htmlFor="course" className="block mb-1">
                                Course :
                            </label>
                            <select
                                name="course"
                                value={edit.course}
                                className="w-96 border"
                                onChange={(e) => {
                                    setEdit({ ...edit, course: e.target.value })
                                }}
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
                                value={edit.address}
                                className="w-96 border"
                                onChange={(e) => {
                                    setEdit({ ...edit, address: e.target.value })
                                }}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-96 rounded-2xl bg-blue-700 text-white py-2 hover:bg-blue-800 mt-2"
                            onClick={() => {
                                handleUpdate(edit._id)
                            }}
                        >
                            Update
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
};
export default ViewCurdData;

