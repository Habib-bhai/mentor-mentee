"use client"

import { useState } from "react"
import { FaHandshake } from "react-icons/fa"
import { useRouter } from "next/navigation"

export default function MentorshipAgreement() {
  const [isChecked, setIsChecked] = useState(false)
  const router = useRouter()

  const handleSignAgreement = () => {
    router.push("/dashboard_powerplay")
  }

  return (
    <div className="min-h-screen bg-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Header - Responsive adjustments */}
        <div className="flex flex-col sm:flex-row items-center justify-between mb-8 sm:mb-12 gap-4 sm:gap-0">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-wide text-center sm:text-left">
            Mentorship Agreement
          </h1>
          <div className="bg-red-500 rounded-full p-3 sm:p-3 shadow-lg">
            <FaHandshake className=" size-[38px] text-white" />
            {/* <Heart className="w-6 h-6 sm:w-8 sm:h-8 text-white fill-white" /> */}
          </div>
        </div>

        {/* Content Sections - Responsive layout */}
        <div className="space-y-8 sm:space-y-0">
          {/* Section 1: Purpose & Partnership */}
          <div className="flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12 py-4 sm:py-6">
            <div className="w-full sm:w-64 lg:w-80 flex-shrink-0">
              <div className="border-2 border-white/40 rounded-xl p-4 sm:p-6 bg-white/5 backdrop-blur-sm h-full flex items-center justify-center min-h-[120px] sm:min-h-0">
                <div className="text-center">
                  <h3 className="font-bold text-lg leading-tight">Purpose</h3>
                  <h3 className="font-bold text-lg leading-tight">& Partnership</h3>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-3 sm:space-y-4 h-full flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-lg leading-relaxed">
                    <span className="font-bold">Mentor:</span> As a mentor, I commit to offering guidance,
                    encouragement, and constructive feedback, helping my mentee explore their goals and gain new
                    perspectives.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed mt-3 sm:mt-0">
                    <span className="font-bold">Mentee:</span> As a mentee, I commit to bringing openness, curiosity,
                    and a willingness to grow, actively participating in each session.
                  </p>
                </div>
                <div className="border-t border-white/30 mt-3 sm:mt-4"></div>
              </div>
            </div>
          </div>

          {/* Section 2: Show Up Wholehearty */}
          <div className="flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12 py-4 sm:py-6">
            <div className="w-full sm:w-64 lg:w-80 flex-shrink-0">
              <div className="border-2 border-white/40 rounded-xl p-4 sm:p-6 bg-white/5 backdrop-blur-sm h-full flex items-center justify-center min-h-[120px] sm:min-h-0">
                <div className="text-center">
                  <h3 className="font-bold text-lg leading-tight">Show Up</h3>
                  <h3 className="font-bold text-lg leading-tight">Wholehearty</h3>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-3 sm:space-y-4 h-full flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-lg leading-relaxed">
                    <span className="font-bold">Be Fully Present:</span> We agree to arrive focused putting aside
                    distractions to be fully present each session to meaningful.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed mt-3 sm:mt-0">
                    <span className="font-bold">Honor Our Time Together:</span> We'll respect the time we've set aside
                    and communicate promptly if rescheduling, understanding that each session is an opportunity to grow.
                  </p>
                </div>
                <div className="border-t border-white/30 mt-3 sm:mt-4"></div>
              </div>
            </div>
          </div>

          {/* Section 3: Build Trust Through Authenticity */}
          <div className="flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12 py-4 sm:py-6">
            <div className="w-full sm:w-64 lg:w-80 flex-shrink-0">
              <div className="border-2 border-white/40 rounded-xl p-4 sm:p-6 bg-white/5 backdrop-blur-sm h-full flex items-center justify-center min-h-[120px] sm:min-h-0">
                <div className="text-center">
                  <h3 className="font-bold text-lg leading-tight">Build Trust Through</h3>
                  <h3 className="font-bold text-lg leading-tight">Authenticity</h3>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-3 sm:space-y-4 h-full flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-lg leading-relaxed">
                    <span className="font-bold">Keep it Confidential:</span> What we discuss stays within our
                    mentorship. We create a safe space where honesty is valued, and trust can grow.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed mt-3 sm:mt-0">
                    <span className="font-bold">Encourage Openness:</span> We commit to being authentic, sharing ideas,
                    challenges, and questions, creating an environment where each of us feels comfortable being
                    ourselves.
                  </p>
                </div>
                <div className="border-t border-white/30 mt-3 sm:mt-6"></div>
              </div>
            </div>
          </div>

          {/* Section 4: Embrace Curiosity & Exploration */}
          <div className="flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12 py-4 sm:py-6">
            <div className="w-full sm:w-64 lg:w-80 flex-shrink-0">
              <div className="border-2 border-white/40 rounded-xl p-4 sm:p-6 bg-white/5 backdrop-blur-sm h-full flex items-center justify-center min-h-[120px] sm:min-h-0">
                <div className="text-center">
                  <h3 className="font-bold text-lg leading-tight">Embrace Curiosity &</h3>
                  <h3 className="font-bold text-lg leading-tight">Exploration</h3>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-3 sm:space-y-4 h-full flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-lg leading-relaxed">
                    <span className="font-bold">Keep an Open Mind:</span> We approach each session with a willingness to
                    explore new ideas and learn actively, knowing that fresh perspectives can lead to surprising
                    insights.
                  </p>
                  <p className="text-base sm:text-lg leading-relaxed mt-3 sm:mt-0">
                    <span className="font-bold">Be Yourself:</span> We promise to bring our unique experiences,
                    strengths, and ideas to each conversation, knowing that authenticity drives meaningful connection.
                  </p>
                </div>
                <div className="border-t border-white/30 mt-3 sm:mt-6"></div>
              </div>
            </div>
          </div>

          {/* Section 5: Midpoint Reflection */}
          <div className="flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12 py-4 sm:py-6">
            <div className="w-full sm:w-64 lg:w-80 flex-shrink-0">
              <div className="border-2 border-white/40 rounded-xl p-4 sm:p-6 bg-white/5 backdrop-blur-sm h-full flex items-center justify-center min-h-[120px] sm:min-h-0">
                <div className="text-center">
                  <h3 className="font-bold text-lg leading-tight">Midpoint</h3>
                  <h3 className="font-bold text-lg leading-tight">Reflection</h3>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-3 sm:space-y-4 h-full flex flex-col justify-between">
                <div>
                  <p className="text-base sm:text-lg leading-relaxed">
                    <span className="font-bold">Reflect on progress:</span> At the halfway mark, we'll take time to
                    reflect on our progress. We'll discuss what's going well, areas to improve, and any adjustments that
                    will help us make the most of the remainder of our time together.
                  </p>
                </div>
                <div className="border-t border-white/30 mt-3 sm:mt-6"></div>
              </div>
            </div>
          </div>

          {/* Section 6: End on a High Note */}
          <div className="flex flex-col sm:flex-row items-stretch gap-6 sm:gap-8 lg:gap-12 py-4 sm:py-6">
            <div className="w-full sm:w-64 lg:w-80 flex-shrink-0">
              <div className="border-2 border-white/40 rounded-xl p-4 sm:p-6 bg-white/5 backdrop-blur-sm h-full flex items-center justify-center min-h-[120px] sm:min-h-0">
                <div className="text-center">
                  <h3 className="font-bold text-lg leading-tight">End on a</h3>
                  <h3 className="font-bold text-lg leading-tight">High Note</h3>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="space-y-2 sm:space-y-3">
                <p className="text-base sm:text-lg leading-relaxed">
                  Throughout this journey, we aim to inspire each other and gain insights that last.
                </p>
                <p className="text-base sm:text-lg leading-relaxed">
                  We're committed to closing our time together with a sense of accomplishment and clear next steps.
                </p>
                <p className="text-base sm:text-lg leading-relaxed">
                  Every mentorship ends, but the impact can last a lifetime.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full Width Checkbox Section*/}
        <div className="mt-8 sm:mt-12 border-2 border-white/40 rounded-xl p-6 sm:p-8 bg-white/5 backdrop-blur-sm">
          <div className="flex items-start gap-3 sm:gap-4 mb-4 sm:mb-6">
            <input
              type="checkbox"
              id="terms-agreement"
              checked={isChecked}
              onChange={(e) => setIsChecked(e.target.checked)}
              className="mt-1 w-4 h-4 sm:w-5 sm:h-5 text-purple-600 bg-transparent border-2 border-white rounded focus:ring-purple-500 focus:ring-2 cursor-pointer"
            />
            <label htmlFor="terms-agreement" className="text-sm sm:text-lg leading-relaxed cursor-pointer flex-1">
              By checking this box, I confirm that I have read and accept the terms of the Mentorship Agreement.
            </label>
          </div>

          {/* Sign In Button*/}
          <div className="flex justify-center">
            <button
              disabled={!isChecked}
              onClick={handleSignAgreement}
              className={`px-6 py-3 sm:px-8 sm:py-4 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 ${
                isChecked
                  ? "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg hover:shadow-xl transform hover:scale-105 cursor-pointer"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed opacity-50"
              }`}
            >
              Sign Agreement
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
