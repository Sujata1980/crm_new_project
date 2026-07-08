import React, { useState } from 'react'

const ForgotPassword = () => {

    const[email,setEmail] = useState("");

  return (
    <div>
        <h2>Forgot Password</h2>
        <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
        />
        <button className="cursor-pointer">Send OTP</button>
    </div>
  )
}

export default ForgotPassword