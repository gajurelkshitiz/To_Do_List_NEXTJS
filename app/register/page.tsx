"use client"

import { useState } from "react";


export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [response, setResponse] = useState('');


    // backend fetch logic here
    const submitHandler = async (e) => {
        e.preventDefault();
        try{
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                body: JSON.stringify({
                    username,
                    password
                })
            })
            const data = await res.json()
            setResponse(data.message)
            if(!res.ok) {
                console.log('Error while registering user', response) 
            }

        } catch(error) {
            console.log("Error while registering user.");
        }
    }


    return (
        <div>
            <h3>Register Here.</h3>
            <form
                onSubmit={submitHandler}
            >
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input 
                    type="text"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <button
                    type="submit"
                >
                    Register
                </button>
            </form>
            <p>
                {response}
            </p>
        </div>
    )
}