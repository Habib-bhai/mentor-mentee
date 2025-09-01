"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { toast } from "react-toastify"

const Register = () => {
  const router = useRouter()
  const [role, setRole] = useState<"mentor" | "mentee">("mentor")
  const [email, setEmail] = useState("")
  const [firstName, setFirstName] = useState("")
  const [lastName, setLastName] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [referral, setReferral] = useState("")

  const handleRegister = async (userData: any) => {
    // This would be replaced with actual API call
    console.log("Register user:", userData)
    return { success: true }
  }

  const handleSignup = async () => {
    if (!email || !firstName || !lastName || !password || !confirmPassword) {
      toast.error("Please fill in all required fields.")
      return
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match.")
      return
    }

    try {
      const result = await handleRegister({
        email,
        password,
        firstName,
        lastName,
        accountType: role.toUpperCase() as "MENTOR" | "MENTEE",
        referral,
      })

      if (result.success) {
        toast.success("Account created successfully!")
        router.push("/questionnaire-screen")
      } else {
        toast.error("Registration failed.")
      }
    } catch (error) {
      toast.error("Registration failed.")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white md:bg-[linear-gradient(to_right,white_60%,#290C4A_40%)]">
      {/* Logo */}
      <div className="flex justify-center pt-8">
        <Image src="/assets/Group 174.svg" alt="Mentor Matches Logo" width={120} height={48} className="h-12 w-auto" />
      </div>

      {/* Main Content */}
      <div className="flex flex-col md:flex-row flex-1 items-center justify-evenly px-4 py-12">
        {/* SignUp Form */}
        <div className="w-full max-w-[399px]">
          <h3 className="text-2xl font-semibold mb-6 text-[#252B42]">Sign Up</h3>

          {/* Role toggle */}
          <div className="flex space-x-8 mb-6 border-b border-gray-200 pb-2">
            {["mentor", "mentee"].map((type) => (
              <button
                key={type}
                onClick={() => setRole(type as "mentor" | "mentee")}
                className={`pb-1 text-lg font-medium transition-all ${
                  role === type ? "border-b-2 border-red-500 text-red-500" : "text-gray-500 hover:text-red-500"
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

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

            <div className="flex gap-3">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  type="text"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                  placeholder="First name"
                />
              </div>

              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                  placeholder="Last name"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                placeholder="Create a password"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                placeholder="Re-enter your password"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Mentor-Matches Registration Code</label>
              <input
                type="text"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                className="w-full h-[70px] bg-[#F5F5F5] rounded-md px-4 outline-none"
                placeholder="Enter registration code"
              />
              <p className="text-xs text-gray-600 mt-2">
                Your employer or sponsor company will provide you with an access code when you register to participate
                in the Mentor-Matches program.{" "}
                <button className="text-primary underline">Click here for more information about registering</button>
              </p>
            </div>

            <button
              onClick={handleSignup}
              className="w-full h-[70px] bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 transition"
            >
              Create Account
            </button>

            <p className="text-center text-sm mt-4">
              Already have an account?{" "}
              <button className="text-primary underline" onClick={() => router.push("/login")}>
                Login
              </button>
            </p>
          </div>
        </div>

        {/* Right Side Image */}
        <div className="w-full max-w-[650px] h-auto md:h-[700px] flex justify-center md:justify-end md:ml-32 mt-10 md:mt-0 pr-0 md:pr-10">
          <Image
            src="/assets/login-image.jpeg"
            alt="Signup visual"
            width={650}
            height={700}
            className="w-full h-full max-h-[700px] object-cover rounded-lg"
          />
        </div>
      </div>
    </div>
  )
}

export default Register
