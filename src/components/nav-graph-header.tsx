"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"

interface NavigationHeaderProps {
  activeTab?: string
}

export default function NavigationHeader({ activeTab }: NavigationHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const router = useRouter()
  const navItems = [
    { name: "Home", href: "/company_dashboard" },
    { name: "Feedback", href: "#" },
    { name: "Inbox", href: "#" },
    { name: "Participants", href: "#" },
    { name: "Settings", href: "#" },
  ]

  return (
    <nav className="bg-gradient-to-r from-primary via-primary to-[#e90104] text-white px-4 sm:px-6 lg:px-8 py-4 relative z-40">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center cursor-pointer min-w-[120px]" onClick={() => router.push("/")}>
          <Image src={"/assets/mentor-logo.svg"} alt="Mentor Matches Logo" height={60} width={60} className="h-12 sm:h-14 w-auto" />
        </div>

        {/* Desktop Navigation Items */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-10">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`transition-colors font-medium ${
                activeTab === item.name ? "text-red-400 font-bold" : "text-white hover:text-gray-200"
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white text-2xl" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4 space-y-3 flex flex-col items-center bg-primary py-4 rounded shadow-lg">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className={`transition-colors font-medium w-full text-center py-2 ${
                activeTab === item.name ? "text-red-400 font-bold" : "text-white hover:text-gray-200"
              }`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
