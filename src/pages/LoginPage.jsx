import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginPage = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)

  const navigate = useNavigate()

  const handleLogin = async () => {

    try {

      const response = await fetch(
        "http://127.0.0.1:8000/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            email: email,
            password: password,
          })
        }
      )

      const data = await response.json()

      console.log(data)

      if (data.message === "Login Successful") {

        // Store user object
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        )

        // Store JWT token
        localStorage.setItem(
          "token",
          data.access_token
        )

        alert(data.message)

        navigate("/dashboard-page")

      } else {
        alert(data.message)
      }

    } catch (error) {
      console.log(error)
      alert("Something went wrong")
    }

  }

  return (
    <div className="flex items-center justify-center">

      <div className="bg-white shadow-md rounded-lg mt-8 p-8 w-80 border border-gray-300">

        <div className="flex flex-col">

          <h1 className="text-3xl font-bold mb-2 text-blue-600 text-center">
            SSI CRM
          </h1>

          <p className="mb-6 text-sm font-semibold text-center text-gray-500">
            Login to your account
          </p>

          {/* Email */}
          <div className="mb-4 text-[12px]">

            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <input
              type="email"
              className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-blue-500"
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

          </div>

          {/* Password */}
          <div className="mb-6 text-[12px]">

            <label className="block mb-2 font-medium">
              Password
            </label>

            <input
              type="password"
              className="w-full border border-gray-300 rounded-md p-2 outline-none focus:border-blue-500"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleLogin()
                }
              }}
            />

          </div>

          <button
            onClick={handleLogin}
            className="bg-blue-600 hover:bg-blue-700 text-white py-1 mt-2 rounded-md font-semibold"
          >
            Login
          </button>

        </div>

      </div>

    </div>
  )
}

export default LoginPage