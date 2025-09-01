"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { toast } from "react-toastify"

interface User {
  accountType: string
  questionnaireFilled: boolean
  hasEnrollment: boolean
  firstName: string
  lastName: string
  id: string
}

const loginAPI = async (credentials: { email: string; password: string }) => {
  // This should be replaced with actual API call
  return new Promise<User>((resolve, reject) => {
    setTimeout(() => {
      if (credentials.email && credentials.password) {
        resolve({
          accountType: "USER",
          questionnaireFilled: false,
          hasEnrollment: false,
          firstName: "John",
          lastName: "Doe",
          id: "1",
        })
      } else {
        reject("Invalid credentials")
      }
    }, 1000)
  })
}

const Login = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    if (!email || !password) {
      toast.error("Please fill in both fields.")
      return
    }

    try {
      const user = await loginAPI({ email, password })

      toast.success("Successfully logged in!")
      localStorage.setItem("user.accountType", `${user.accountType}`)
      localStorage.setItem("questionnaireFilled", `${user.questionnaireFilled}`)
      localStorage.setItem("user.hasEnrollment", `${user.hasEnrollment}`)
      localStorage.setItem("user.firstName", `${user.firstName}`)
      localStorage.setItem("user.lastName", `${user.lastName}`)
      localStorage.setItem("user.id", `${user.id}`)

      if (user.accountType === "ADMIN") {
        router.push("/admin-dashboard")
      } else if (user.hasEnrollment) {
        router.push("/mentorship")
      } else if (user.questionnaireFilled) {
        router.push("/to-be-matched")
      } else if (!user.questionnaireFilled) {
        router.push("/questionairre")
      }
    } catch (error) {
      toast.error((error as string) || "Login failed.")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white md:bg-[linear-gradient(to_right,white_60%,#290C4A_40%)]">
      {/* Top Header with Home button and Logo */}
      <div className="flex justify-between items-center px-4 pt-6">
        {/* Home Button (Left or Right as per need) */}
        <button
          onClick={() => router.push("/")}
          className="text-[#E9333F] font-montserrat font-bold text-[14px] lg:text-[15px] xl:text-[16px] px-3 lg:px-4 py-1 rounded-md hover:bg-[#E9333F] hover:text-white hover:scale-105 hover:shadow-lg transition-all duration-300 w-36 lg:w-40 text-center"
        >
          ← Back to Home
        </button>

        {/* Centered Logo */}
        <div className="flex-1 flex justify-center">
          <Image
            src="/assets/Group 174.svg"
            alt="Mentor Matches Logo"
            width={200}
            height={56}
            className="h-12 sm:h-14 w-auto cursor-pointer"
            onClick={() => router.push("/")}
          />
        </div>

        {/* Invisible placeholder to balance the space */}
        <div className="w-[120px]">{/* Matches button width */}</div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row flex-1 items-center justify-evenly px-4 py-12">
        {/* Login Form */}
        <div className="w-full max-w-[399px]">
          <h3 className="text-2xl font-semibold mb-6 text-[#252B42]">Login</h3>

          {/* Inputs */}
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                placeholder="Enter your password"
              />
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="form-checkbox" />
                <span className="text-gray-600">Remember me?</span>
              </label>
              <button className="text-red-500 hover:underline">Forgot Password?</button>
            </div>

            <button
              className="w-full h-[70px] bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 transition"
              onClick={handleLogin}
            >
              Log In
            </button>

            <p className="text-center text-sm mt-4">
              Don't have an account?{" "}
              <button className="text-primary underline" onClick={() => router.push("/register")}>
                Register
              </button>
            </p>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="w-full max-w-[750px] h-auto lg:h-[500px] xl:h-[600px] flex justify-center">
          <Image
            src="/assets/MM-login-page.png"
            alt="Login visual"
            width={750}
            height={600}
            className="w-full h-full object-contain lg:object-cover rounded-lg"
            loading="lazy"
            style={{
              maxWidth: "min(100%, 750px)",
              maxHeight: "600px",
              width: "auto",
              height: "auto",
            }}
          />
        </div>
      </div>
    </div>
  )
}

export default Login
