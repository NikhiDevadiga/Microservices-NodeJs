import React, { useState } from 'react'
import axios from "axios"

function authUser() {
    const [formdata, setFormdata] = useState({
        name: "",
        email: "",
        password: ""
    })
    const [message, setMessage] = useState("");

    function handleChange(e) {
        setFormdata({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }

    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:3000/user/api/registerUser", formdata)
            setMessage(res.data.message)
            setFormdata({
                name: "",
                email: '',
                password: ""
            })
        } catch (err) {
            console.log(err);
            setMessage(err.response?.data.message);
        }
    }

    return (
        <div style={{ display: 'flex', alignItems: "center", justifyContent: "center", height: "100vh" }}>
            <form onSubmit={handleSubmit} style={{ backgroundColor: "white", width: "500px", height: "300px", padding: "15px", color:'black' }}>
                <h2 style={{ color: 'black', textAlign: "center" }}>User Registration</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: "1rem", justifyContent: 'center', alignItems: 'center' }}>
                    <input style={{ height: "2rem", width: "18rem" }} type="text" name="name" value={formdata.name} placeholder='Enter name' onChange={handleChange} />
                    <input style={{ height: "2rem", width: "18rem" }} type="text" name="email" value={formdata.email} placeholder='Enter email' onChange={handleChange} />
                    <input style={{ height: "2rem", width: "18rem" }} type="password" name="password" value={formdata.password} placeholder='Enter password' onChange={handleChange} />
                    <button style={{ height: "2rem", width: "10rem" }} type="submit">Submit</button>
                    {message && (
                        <p style={{ color: "red" }}>{message}</p>
                    )}
                </div>
                <div style={{textAlign:"center", userSelect:'none'}}>
                    <p>Already registered? <span style={{cursor:"pointer"}}>Login</span></p>
                </div>
            </form>
        </div>
    )
}

export default authUser