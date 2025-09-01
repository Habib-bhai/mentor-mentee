"use client"
import { useRouter } from "next/navigation"
import Image from "next/image"

export default function PowerPlayTrack() {
  const router = useRouter()

  const handleSignAgreement = () => {
    router.push("/mentorship-agreement")
  }

  return (
    <div
      className="min-h-screen text-white p-4 sm:p-6 md:p-8 flex flex-col"
      style={{
        background: `linear-gradient(to right, #e90104, #981e34, #290C4A, #290C4A)`,
        height: "fit-content",
      }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 md:mb-8 gap-4">
        {/* Heading */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center sm:text-left order-2 sm:order-1 w-full sm:w-auto">
          WELCOME TO THE POWER PLAY TRACK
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
          <h2 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3">Mastering Leadership, Business & Influence</h2>
          <p className="text-xs sm:text-sm leading-relaxed">
            This track is for women who want to own the room, command respect, and lead with authority, whether they are
            scaling a business, stepping into a leadership role, or positioning themselves for board seats and executive
            opportunities.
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
                    Owning your Voice
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Speaking with Confidence & Authority
                  </div>
                  <p className="text-xs sm:text-sm">
                    A powerful leader knows their worth and isn't afraid to own their space. This month is all about
                    developing a commanding presence, communicating with confidence, and mastering high-impact
                    conversations.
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
                    The Art of Self Promotion
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Owning Your Achievements & Raising Your Visibility
                  </div>
                  <p className="text-xs sm:text-sm">
                    Many women hesitate to self-promote, fearing they'll seem arrogant. This month focuses on reframing
                    visibility as a leadership tool and positioning yourself for high-impact opportunities.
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
                    Confident Decision Making
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Making Bold & Decisive Moves
                  </div>
                  <p className="text-xs sm:text-sm">
                    Every high-stakes leader must make tough decisions with confidence. This month is about eliminating
                    hesitation, trusting your instincts, and taking control of your career or business trajectory.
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
                    Negotiation & Influence
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Advocating for Yourself & Others
                  </div>
                  <p className="text-xs sm:text-sm">
                    Negotiation isn't just about salary—it's about power, influence, and positioning. This month helps
                    mentees build their negotiation toolkit and confidently advocate for themselves in any setting.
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
                    The Power of Strategic Networking
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Creating Meaningful & Impactful Connections
                  </div>
                  <p className="text-xs sm:text-sm">
                    Success isn't just about what you know—it's about who knows you. This month teaches mentees how to
                    build and leverage their network to drive real career opportunities.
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
                    Leadership in Action
                  </div>
                </div>
                <div className="flex-1">
                  <div className="font-bold mb-1 sm:mb-2 border-b border-white pb-1 text-sm sm:text-base">
                    Theme: Owning your Legacy & Impact
                  </div>
                  <p className="text-xs sm:text-sm">
                    This final month is about solidifying leadership, influence and ensuring that mentees carry their
                    learnings forward in a way that drives lasting impact.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Two Separate Cards */}
        <div className="lg:col-span-1 space-y-8 sm:space-y-12 md:space-y-16 lg:space-y-20 flex flex-col items-center lg:items-start">
          {/* First Card - Mentor Mentee Card */}
          <div className="bg-white text-black rounded-[20px] mt-10 px-4 sm:px-6 py-4 sm:py-5 shadow-lg w-full min-w-[250px] max-w-[350px] lg:max-w-[250px] min-h-[280px] sm:min-h-[300px] flex flex-col justify-start mx-auto">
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
