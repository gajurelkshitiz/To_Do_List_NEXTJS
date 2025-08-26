"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseclient"

export type LoginResponse = {
  message: string;
}


export default function Home() {

  const [message, setMessage] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const submitHandler = async () => {
    try{
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          username,
          password
        })
      });
      if (!res.ok) {
        console.log("Error fetching data");
        return;
      }
      const data: LoginResponse = await res.json();
      setMessage(data.message);
      

    } catch(err){
      console.log("Error occured, ", err);
    }
  }


  return (
    <>
    <h1>
      Todo List!!!
    </h1>

    <form className="max-w-[200px] border-2">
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

      

    </form>

    
    <button 
      className="bg-blue-500"
      onClick={submitHandler}
      > 
      Submit 
    </button>

    <p>
      {message}
    </p>
    </>
  )
}