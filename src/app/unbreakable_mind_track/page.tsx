"use client"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function UnbreakableMindsetTrack() {
  const router = useRouter()

  const handleSignAgreement = () => {
    router.push("/mentorship-agreement")
  }

  return (
    <div
      className="min-h-screen text-white p-4 sm:p-6 md:p-8 flex flex-col"
      style={{
        background: `linear-gradient(to right, #e90104, #981e34, #290C4A, #290C4A)`,
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center sm:text-left order-2 sm:order-1 w-full sm:w-auto">
          WELCOME TO THE UNBREAKABLE MINDSET TRACK
        </h1>

        {/* Logo */}
        <div
          className="flex items-center cursor-pointer min-w-[120px] order-1 sm:order-2 self-start sm:self-auto"
          onClick={() => router.push("/")}
        >
          <Image
            src="/assets/mentor-logo.svg"
            alt="Mentor Matches Logo"
            width={56}
            height={56}
            className="h-12 sm:h-14 w-auto"
          />
        </div>
      </div>

      {/* Program Description - Full Width */}
      <div className="mb-6 md:mb-8">
        <div className="bg-primary p-3 sm:p-4 rounded-lg">
          <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Resilience, Risk-Taking & Unapologetic Success</h2>
          <p className="text-xs sm:text-sm leading-relaxed">
            This track is for ambitious women who want to cultivate resilience, courage, and an unapologetic approach to
            success. It's for the women who have big visions but sometimes second-guess themselves, who have been
            underestimated but are ready to prove their value, and who want to turn setbacks into stepping stones.
          </p>
        </div>
      </div>

      {/* Main Content - Monthly Modules and Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-20">
        {/* Left Section - Monthly Modules */}
        <div className="lg:col-span-2">
          {/* Monthly Modules with Underlines */}
          <div className="space-y-4 sm:space-y-6">
            {/* Month 1 */}
            <div className="border-b-2 border-white pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white text-black p-3 rounded w-full sm:w-[200px] border-b-4 border-red-600 h-[110px] flex flex-col">
                  <div className="text-red-600 text-xs sm:text-sm font-bold border-b border-red-600 pb-1">Month 1</div>
                  <div className="font-bold border-b border-gray-300 pb-1 mt-1 text-sm sm:text-base flex-grow flex items-center">
                    Tackling Imposter Syndrome
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Stepping into your Power
                  </div>
                  <p className="text-xs sm:text-sm">
                    The self-doubt stops now. This month is about recognizing and dismantling imposter syndrome,
                    developing a mindset of capability and conviction, and ensuring that you own your space in every
                    room you enter.
                  </p>
                </div>
              </div>
            </div>

            {/* Month 2 */}
            <div className="border-b-2 border-white pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white text-black p-3 rounded w-full sm:w-[200px] border-b-4 border-red-600 h-[110px] flex flex-col">
                  <div className="text-red-600 text-xs sm:text-sm font-bold border-b border-red-600 pb-1">Month 2</div>
                  <div className="font-bold border-b border-gray-300 pb-1 mt-1 text-sm sm:text-base flex-grow flex items-center">
                    Managing Stress & Burnout
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Mastering Energy & Prioritization
                  </div>
                  <p className="text-xs sm:text-sm">
                    Success shouldn't come at the cost of mental health and well-being. This month is about
                    understanding personal energy cycles, building resilience, and setting boundaries that protect both
                    career growth and personal fulfillment.
                  </p>
                </div>
              </div>
            </div>

            {/* Month 3 */}
            <div className="border-b-2 border-white pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white text-black p-3 rounded w-full sm:w-[200px] border-b-4 border-red-600 h-[110px] flex flex-col">
                  <div className="text-red-600 text-xs sm:text-sm font-bold border-b border-red-600 pb-1">Month 3</div>
                  <div className="font-bold border-b border-gray-300 pb-1 mt-1 text-sm sm:text-base flex-grow flex items-center">
                    Navigating Career Pivots
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Owning your Next Move
                  </div>
                  <p className="text-xs sm:text-sm">
                    Careers aren't linear, and reinvention is a power move, not a setback. This month focuses on helping
                    mentees embrace change with confidence, evaluate career shifts strategically, and turn transitions
                    into opportunities.
                  </p>
                </div>
              </div>
            </div>

            {/* Month 4 */}
            <div className="border-b-2 border-white pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white text-black p-3 rounded w-full sm:w-[200px] border-b-4 border-red-600 h-[110px] flex flex-col">
                  <div className="text-red-600 text-xs sm:text-sm font-bold border-b border-red-600 pb-1">Month 4</div>
                  <div className="font-bold border-b border-gray-300 pb-1 mt-1 text-sm sm:text-base flex-grow flex items-center">
                    Breaking Bias & Glass Ceilings
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Owning your Space & Making an Impact
                  </div>
                  <p className="text-xs sm:text-sm">
                    Women are often told to "lean in," but what happens when the system isn't built for you? This month
                    focuses on dismantling bias, challenging systemic barriers, and ensuring that the door stays open
                    for others once you've walked through it.
                  </p>
                </div>
              </div>
            </div>

            {/* Month 5 */}
            <div className="border-b-2 border-white pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white text-black p-3 rounded w-full sm:w-[200px] border-b-4 border-red-600 h-[110px] flex flex-col">
                  <div className="text-red-600 text-xs sm:text-sm font-bold border-b border-red-600 pb-1">Month 5</div>
                  <div className="font-bold border-b border-gray-300 pb-1 mt-1 text-sm sm:text-base flex-grow flex items-center">
                    Thriving in Uncertainty
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Becoming Unshakable
                  </div>
                  <p className="text-xs sm:text-sm">
                    Whether navigating an economic downturn, industry disruption, or personal change, the most
                    successful leaders stay agile, adaptable, and resilient. This month is about developing a mindset
                    that thrives in uncertainty.
                  </p>
                </div>
              </div>
            </div>

            {/* Month 6 */}
            <div className="border-b-2 border-white pb-3 sm:pb-4">
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <div className="bg-white text-black p-3 rounded w-full sm:w-[200px] border-b-4 border-red-600 h-[110px] flex flex-col">
                  <div className="text-red-600 text-xs sm:text-sm font-bold border-b border-red-600 pb-1">Month 6</div>
                  <div className="font-bold border-b border-gray-300 pb-1 mt-1 text-sm sm:text-base flex-grow flex items-center">
                    Creating a Lasting Legacy
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Your Influence, Your Impact
                  </div>
                  <p className="text-xs sm:text-sm">
                    Your career is more than a series of accomplishments—it's a legacy in the making. This month is
                    about defining what that legacy looks like and ensuring that your work has lasting impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Two Separate Cards */}
        <div className="lg:col-span-1 space-y-8 sm:space-y-12 md:space-y-16 lg:space-y-20 flex flex-col items-center lg:items-start">
          {/* First Card - Mentor Mentee Card */}
          <div className="bg-white text-black rounded-[20px] px-4 sm:px-6 py-4 sm:py-5 shadow-lg w-full min-w-[250px] max-w-[350px] lg:max-w-[250px] min-h-[280px] sm:min-h-[300px] flex flex-col justify-start mx-auto">
            <h3 className="text-lg sm:text-xl font-bold text-center mb-6 sm:mb-8">Your Match</h3>

            <div className="flex justify-center gap-8 sm:gap-10 mt-6 sm:mt-8 mb-4">
              {/* Mentor */}
              <div className="text-center flex flex-col items-center">
                <div className="w-16 sm:w-20 h-16 sm:h-20 bg-gray-200 rounded-full mb-3 sm:mb-4 flex items-center justify-center shadow-md overflow-hidden">
                  <Image
                    src="/assets/MM right silhouette.png"
                    alt="Mentor"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="text-sm sm:text-base">
                  <div className="text-red-600 font-bold">Mentor</div>
                  <div className="text-xs sm:text-sm text-gray-600 mt-1">1st name</div>
                </div>
              </div>

              {/* Mentee */}
              <div className="text-center flex flex-col items-center">
                <div className="w-16 sm:w-20 h-16 sm:h-20 bg-gray-200 rounded-full mb-3 sm:mb-4 flex items-center justify-center shadow-md overflow-hidden">
                  <Image
                    src="/assets/MM left silhouette.png"
                    alt="Mentee"
                    width={80}
                    height={80}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="text-sm sm:text-base">
                  <div className="text-red-600 font-bold">Mentee</div>
                  <div className="text-xs sm:text-sm text-gray-600 mt-1">1st name</div>
                </div>
              </div>
            </div>
          </div>

          {/* Second Card - Sign Your Agreement */}
          <div className="bg-white text-black rounded-[20px] px-4 sm:px-6 py-8 sm:py-10 shadow-lg w-full min-w-[250px] max-w-[350px] lg:max-w-[250px] min-h-[280px] sm:min-h-[300px] flex flex-col justify-between mx-auto">
            <div className="text-center">
              <div className="text-lg sm:text-xl font-semibold mb-8 sm:mb-10 pt-2 sm:pt-4 leading-snug">
                Sign Your
                <br />
                Mentorship
                <br />
                Agreement
              </div>

              <button
                onClick={handleSignAgreement}
                className="bg-[#ff0000] text-white px-6 sm:px-8 py-3 sm:py-4 my-8 sm:my-6 rounded-lg font-bold hover:from-red-600 hover:to-red-700 transition-all duration-300 shadow-lg transform hover:scale-105 text-base"
              >
                Sign Here
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
