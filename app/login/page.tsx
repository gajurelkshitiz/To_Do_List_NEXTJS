"use client";

import { useState } from "react";

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');

    const submitHandler = async (e) => {
        e.preventDefault();
        try{
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                body: JSON.stringify({
                    username,
                    password
                })
            })
            const data = await res.json();
            setMessage(data.message);

        } catch(error) {
            console.log("Error Occured. ", error);
        }
    }

    return (
        <div>
            <h2 className="bg-blue-200 align-center">Login Page</h2>
            
            <form
                className="border-2 flex flex-col w-1/3"
                onSubmit={submitHandler}

            >
                <input 
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => {setUsername(e.target.value)}}
                />
                <input 
                    type="text"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => {setPassword(e.target.value)}}
                />
                <button 
                    type="submit"
                >
                    Submit
                </button>
            </form>

            <p>
                {message}
            </p>
        </div>
    )


}