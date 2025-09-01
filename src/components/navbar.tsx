"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Navbar() {
  const router = useRouter()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-gradient-to-r from-primary via-primary to-[#e90104] text-white px-4 sm:px-6 lg:px-8 py-4 relative z-40">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center cursor-pointer min-w-[100px]" onClick={() => router.push("/")}>
          <img src="/assets/mentor-logo.svg" alt="Mentor Matches Logo" className="h-10 sm:h-12 w-auto" />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
          <a href="/" className="hover:text-gray-200 transition-colors">
            Learning Plan
          </a>
          <a href="/" className="hover:text-gray-200 transition-colors">
            Calendar
          </a>
          <a href="/" className="hover:text-gray-200 transition-colors">
            Resources
          </a>
          <a href="/" className="hover:text-gray-200 transition-colors">
            Chat
          </a>
        </div>

        {/* User Info - Desktop */}
        <div className="hidden md:block text-right">
          <div className="font-medium">First & Last Name</div>
          <div className="text-white/80 text-sm">email address</div>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white text-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 space-y-3 flex flex-col items-center bg-primary py-4 rounded shadow-lg">
          <a href="/" className="hover:text-gray-200 transition-colors">
            Learning Plan
          </a>
          <a href="/" className="hover:text-gray-200 transition-colors">
            Calendar
          </a>
          <a href="/" className="hover:text-gray-200 transition-colors">
            Resources
          </a>
          <a href="/" className="hover:text-gray-200 transition-colors">
            Chat
          </a>
          <div className="text-center pt-3 border-t border-white/20 w-full">
            <div className="font-medium">First & Last Name</div>
            <div className="text-white/80 text-sm">email address</div>
          </div>
        </div>
      )}
    </nav>
  )
}
