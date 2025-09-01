"use client"

import { useState, useEffect } from "react"
import { useRouter, usePathname } from "next/navigation"
import Link from "next/link"
import RequestDemoModal from "./RequestDemoModal"
import Image from "next/image"

const Header = () => {
  const router = useRouter()
  let location = window.location
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [howItWorksActive, setHowItWorksActive] = useState(false)

  // Scroll to top when path changes
  useEffect(() => {
    window.scrollTo(0, 0)

    // Set active state based on URL hash
    if (pathname === "/" && window.location.hash === "#how-it-works") {
      setHowItWorksActive(true)
    } else {
      setHowItWorksActive(false)
    }
  }, [pathname])

  useEffect(() => {
    console.log("[v0] Mobile menu state:", isMenuOpen)
  }, [isMenuOpen])

  const isActive = (path: string) => {
    return pathname === path && !howItWorksActive
  }

  // Fixed navigation to home
  const goToHome = () => {
    setHowItWorksActive(false)
    setIsMenuOpen(false)

    if (pathname !== "/") {
      router.push("/")
    } else {
      window.scrollTo(0, 0)
    }
  }

  const handleHowItWorksClick = () => {
    setHowItWorksActive(true)
    setIsMenuOpen(false)

    if (pathname !== "/") {
      router.push("/#how-it-works")
    } else {
      // Scroll to heading with offset
      const el = document.getElementById("how-it-works")
      if (el) {
        const yOffset = -80 // Adjust based on header height
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset
        window.scrollTo({ top: y, behavior: "smooth" })
      }
    }
  }

  const handlePressLogin = () => {
    router.push("/login")
  }

  const toggleMobileMenu = () => {
    console.log("[v0] Hamburger clicked, current state:", isMenuOpen)
    setIsMenuOpen(!isMenuOpen)
  }


  return (
   <>
   {location.pathname !== "/company_dashboard" && location.pathname !== "/dashboard_powerplay" && location.pathname !== "/dashboard_unbreakable_mindset" && location.pathname !== "/enrollment_dashboard" && location.pathname !== "/program_engagement_dashboard" && location.pathname !== "/program_rating_dashboard" ? <header className="bg-primary sticky top-0 flex items-center justify-between px-4 sm:px-6 lg:px-8 py-4 h-20 z-50 w-full">
      {isModalOpen && <RequestDemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}

      {/* Logo */}
      <div className="flex items-center cursor-pointer min-w-[120px]" onClick={goToHome}>
        <Image src="/assets/mentor-logo.svg" alt="Mentor Matches Logo" height={60} width={60} className="h-12 sm:h-14 w-auto" loading="eager" />
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8 ml-8">
        <button
          onClick={goToHome}
          className={`text-[15px] lg:text-[16px] xl:text-[17px] hover:opacity-80 transition-all font-nunito ${
            isActive("/") ? "text-[#E9333F]" : "text-white"
          } bg-transparent border-none p-0 cursor-pointer`}
        >
          Home
        </button>

        <button
          onClick={handleHowItWorksClick}
          className={`text-[15px] lg:text-[16px] xl:text-[17px] hover:opacity-80 transition-all font-nunito ${
            howItWorksActive ? "text-[#E9333F]" : "text-white"
          } bg-transparent border-none p-0 cursor-pointer`}
        >
          How It Works
        </button>

        <Link
          href="/about"
          onClick={() => {
            setHowItWorksActive(false)
            setIsMenuOpen(false)
          }}
          className={`text-[15px] lg:text-[16px] xl:text-[17px] hover:opacity-80 transition-all font-nunito ${
            isActive("/about") ? "text-[#E9333F]" : "text-white"
          }`}
        >
          About Us
        </Link>

        <Link
          href="/pricing"
          onClick={() => {
            setHowItWorksActive(false)
            setIsMenuOpen(false)
          }}
          className={`text-[15px] lg:text-[16px] xl:text-[17px] hover:opacity-80 transition-all font-nunito ${
            isActive("/pricing") ? "text-[#E9333F]" : "text-white"
          }`}
        >
          Pricing
        </Link>

        <Link
          href="/contact"
          onClick={() => {
            setHowItWorksActive(false)
            setIsMenuOpen(false)
          }}
          className={`text-[15px] lg:text-[16px] xl:text-[17px] hover:opacity-80 transition-all font-nunito ${
            isActive("/contact") ? "text-[#E9333F]" : "text-white"
          }`}
        >
          Contact us
        </Link>
      </nav>

      <button
        className="md:hidden text-white focus:outline-none ml-4 relative w-8 h-8 flex flex-col justify-center items-center transition-all duration-300 z-50"
        onClick={toggleMobileMenu}
        aria-label="Toggle mobile menu"
      >
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 ${isMenuOpen ? "rotate-45 translate-y-1.5" : ""}`}
        ></span>
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 mt-1 ${isMenuOpen ? "opacity-0" : ""}`}
        ></span>
        <span
          className={`block w-6 h-0.5 bg-white transition-all duration-300 mt-1 ${isMenuOpen ? "-rotate-45 -translate-y-1.5" : ""}`}
        ></span>
      </button>

      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setIsMenuOpen(false)} />
      )}

      {isMenuOpen && (
        <div className="fixed top-20 left-0 w-full bg-gradient-to-b from-primary to-[#d12a3a] shadow-2xl md:hidden z-50 animate-slide-down">
          <div className="flex flex-col items-center space-y-6 py-8 px-4">
            <button
              onClick={goToHome}
              className={`text-[20px] font-nunito transition-all duration-200 hover:scale-105 hover:text-opacity-80 ${
                isActive("/") ? "text-[#FFE4E6] font-semibold" : "text-white"
              } bg-transparent border-none p-2 cursor-pointer`}
            >
              Home
            </button>

            <button
              onClick={handleHowItWorksClick}
              className={`text-[20px] font-nunito transition-all duration-200 hover:scale-105 hover:text-opacity-80 ${
                howItWorksActive ? "text-[#FFE4E6] font-semibold" : "text-white"
              } bg-transparent border-none p-2 cursor-pointer`}
            >
              How It Works
            </button>

            <Link
              href="/about"
              onClick={() => setIsMenuOpen(false)}
              className={`text-[20px] font-nunito transition-all duration-200 hover:scale-105 hover:text-opacity-80 p-2 ${
                isActive("/about") ? "text-[#FFE4E6] font-semibold" : "text-white"
              }`}
            >
              About Us
            </Link>

            <Link
              href="/pricing"
              onClick={() => setIsMenuOpen(false)}
              className={`text-[20px] font-nunito transition-all duration-200 hover:scale-105 hover:text-opacity-80 p-2 ${
                isActive("/pricing") ? "text-[#FFE4E6] font-semibold" : "text-white"
              }`}
            >
              Pricing
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsMenuOpen(false)}
              className={`text-[20px] font-nunito transition-all duration-200 hover:scale-105 hover:text-opacity-80 p-2 ${
                isActive("/contact") ? "text-[#FFE4E6] font-semibold" : "text-white"
              }`}
            >
              Contact us
            </Link>

            <div className="flex flex-col items-center space-y-4 w-full px-6 pt-6 border-t border-white border-opacity-20">
              <button
                onClick={() => {
                  handlePressLogin()
                  setIsMenuOpen(false)
                }}
                className="text-white font-montserrat font-bold text-[18px] border-2 border-white px-6 py-3 rounded-lg hover:bg-white hover:text-primary hover:scale-105 hover:shadow-xl transition-all duration-300 w-full max-w-xs text-center backdrop-blur-sm"
              >
                Login
              </button>
              <button
                onClick={() => {
                  setIsModalOpen(true)
                  setIsMenuOpen(false)
                }}
                className="bg-[#E9333F] text-white font-montserrat font-bold text-[18px] px-6 py-3 rounded-lg hover:bg-[#d12a3a] hover:scale-105 hover:shadow-xl transition-all duration-300 w-full max-w-xs text-center shadow-lg"
              >
                Request Demo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Login and Demo Buttons */}
      <div className="hidden md:flex items-center space-x-3 lg:space-x-4 min-w-[280px] lg:min-w-[300px] justify-end">
        <button
          onClick={handlePressLogin}
          className="text-white font-montserrat font-bold text-[14px] lg:text-[15px] xl:text-[16px] border-2 border-white px-3 lg:px-4 py-1 rounded-md hover:bg-white hover:text-[#FE0035] hover:scale-105 hover:shadow-lg transition-all duration-300 w-32 lg:w-36 xl:w-40 text-center"
        >
          Login
        </button>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#E9333F] text-white font-montserrat font-bold text-[14px] lg:text-[15px] xl:text-[16px] px-3 lg:px-4 py-1 rounded-md hover:border-2 hover:scale-105 hover:shadow-lg transition-all duration-300 w-32 lg:w-36 xl:w-40 text-center"
        >
          Request Demo
        </button>
      </div>
    </header> : "" }
   </>
  )
}

export default Header
