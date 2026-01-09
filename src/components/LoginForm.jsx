import axios from 'axios';
import React, { useState } from "react";
import { toast } from 'react-toastify';
import { z } from "zod"
const LoginForm = () => {

    const schema = z.object({
        email: z.string().email("Should be in Email Format").min(1, "email should be required"),
        password: z.string("Password should be strong").min(5, "password should be five")
    })

    const [error, setError] = useState({})
    const [form, setForm] = useState({
        email: "",
        password: ""

    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({
            ...form,
            [name]: value,
        });

        setError(
            {
                ...error,
                [name]: "",
            }
        )
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = schema.safeParse(form);
        if (!result.success) {
            const fieldError = {}
            result.error.issues.forEach((issue) => {
                fieldError[issue.path[0]] = issue.message
            })
            setError(fieldError)
            return;
        }

        await axios.post(
            "https://jsonplaceholder.typicode.com/users",
            form
        );
        toast.success("Data Added Successfully!!")
        // alert("successfull");

        setForm({
            email: "",
            password: ""
        })
    };

    return (
        <div className='flex justify-center items-center min-h-screen'>
            <form onSubmit={handleSubmit}>
                <div className='text-center bg-white shadow-2xl w-96 p-6 rounded-2xl '>
                    <h1 className='text-3xl font-bold' >Login</h1>
                    <input
                        type="text"
                        name="email"
                        id=""
                        placeholder='Email'
                        className=' focus:outline-none border rounded-xl w-full p-2  mb-4 mt-3.5'
                        value={form.email} onChange={handleChange} />
                    {error.email && <p className='text-red-500'>{error.email}</p>}

                    <input
                        type="password"
                        name="password"
                        id=""
                        placeholder='Password'
                        className='border rounded-xl focus:outline-none  p-2 w-full '
                        value={form.password} onChange={handleChange} />
                    {error.password && <p className='text-red-500'>{error.password}</p>}
                    <button type="submit"
                        className='w-full bg-blue-800 text-white mt-4 p-2 rounded-xl cursor-pointer' >
                        Login</button>
                    <p className='mt-4 font-medium text-gray-600'>Don't have an account? </p>
                </div>
            </form>
        </div>
    )
}

export default LoginForm

// validation