import axios from 'axios'
import React, { useState } from 'react'

const Form = () => {
  const [form, setform] = useState({
    firstname: "",
    lastname: "",
    password: ""
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setform({
      ...form,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const res = await axios.post("https://jsonplaceholder.typicode.com/users", form)
    alert("successfully added", res)

  }
  return (
    <div>
      <h1 className="font-extralight">User Registration</h1>
      <form onSubmit={handleSubmit}>
        FirstName: <input type='text' name='firstname' onChange={handleChange} value={form.firstname} required /><br></br>
        LastName: <input type='text' name='lastname' onChange={handleChange} value={form.lastname} /><br></br>
        Password: <input type='text' name='password' onChange={handleChange} value={form.password} /><br></br>
        <button type='submit'>Submit </button>
      </form>
    </div>
  )
}

export default Form