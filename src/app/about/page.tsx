"use client"

const cardData = [
  {
    icon: "/assets/user-icon.svg",
    title: "Boost Employee Engagement",
    description: "Mentorship builds bridges, transforming the workplace into a hub of excitement and shared vision.",
  },
  {
    icon: "/assets/material-symbols_timer.svg",
    title: "Reduce Turnover",
    description: "Strong bonds lead to strong teams. With mentors to guide and support, people feel rooted and valued.",
  },
  {
    icon: "/assets/material-symbols_social-leaderboard.svg",
    title: "Cultivate Tomorrow's Leaders",
    description: "Mentorship accelerates growth, shaping today's high potentials into tomorrow's change-makers.",
  },
  {
    icon: "/assets/fluent_diversity-20-filled.svg",
    title: "Promote Diversity",
    description:
      "Mentor-Matches is where different backgrounds and viewpoints come together to create strength in unity.",
  },
  {
    icon: "/assets/star-red.svg",
    title: "Elevate Success",
    description:
      "When employees thrive, organizations do too. We nurture well-being, passion, and even the bottom line!",
  },
  {
    icon: "/assets/solar_cup-bold.svg",
    title: "Champion Social Mobility",
    description: "Opens doors and fosters inclusive work environments, where talent strives regardless of background",
  },
]

const AboutPage = () => {
  return (
    <div className="bg-white">
      <div className="min-h-screen bg-primary text-[#FCFCFC]">
        <h1 className=" bg-primary text-[#FCFCFC] text-2xl sm:text-3xl md:text-4xl font-bold  text-center mb-10">
          About Us
        </h1>

        <div className=" flex flex-col px-4 sm:px-10 md:px-20 bg-white  w-full">
          <div className="max-w-[1150px] mx-auto mt-8 mb-2 flex flex-col lg:flex-row gap-6">
            {/* Why We Exist Section */}
            <div className="bg-[#DADBF9] border-4 border-[#b2b3dd] rounded-[30px] p-6 lg:p-8 flex-1 w-full max-w-full lg:max-w-[500px]">
              <h3 className="text-2xl font-bold text-[#252B42] mb-6">Why We Exist</h3>
              <p className="text-[#252B42]">
                We believe potential is one of the most powerful forces in the world. When people are truly seen,
                supported, and challenged to grow, extraordinary things happen. Confidence rises. Careers accelerate.
                Ideas take shape. Leaders emerge.
                <br />
                <br />
                With over 25 years creating transformative mentorship experiences, we have seen firsthand what
                meaningful connections can spark. The right match at the right time can open doors, shift perspectives,
                and change the course of a life.
                <br />
                <br />
                We co-founded Mentor Matches to create more of these moments — for more people, in more places.
                <br />
                <br />
                Growth should not be left to chance. It should be cultivated, guided, and championed.
              </p>
            </div>

            {/* Right Side - Two Horizontal Cards */}
            <div className="flex-1 flex flex-col gap-6">
              {/* How We Do It Section */}
              <div className="border-4 border-grey rounded-[30px] p-6 lg:p-8 h-full">
                <h3 className="text-2xl font-bold text-[#252B42] mb-6">How We Do It</h3>
                <p className="text-[#252B42]">
                  We turn mentorship into momentum. Our platform combines behavioural intelligence with deep human
                  insight to build purposeful, lasting connections. Every match is intentional. Every journey is
                  designed to build trust, inspire clarity, and drive meaningful growth.
                  <br />
                  <br />
                  We create space for mentors and mentees to show up fully, reflect deeply, and move forward with
                  confidence.
                </p>
              </div>

              {/* What We Do Section */}
              <div className="border-4 border-grey rounded-[30px] p-6 lg:p-8 h-full">
                <h3 className="text-2xl font-bold text-[#252B42] mb-6">What We Do</h3>
                <p className="text-[#252B42]">
                  Mentor Matches is a human-first, AI-powered platform that makes mentorship easy to begin and
                  impossible to forget. We match people through behavioural insight and mindset alignment, eliminating
                  the guesswork and taking care of the details. What remains is what matters most — connection,
                  progress, and transformation.
                  <br />
                  <br />
                  This is mentorship as it should be. Personal. Intentional. Life-changing.
                </p>
              </div>
            </div>
          </div>
          <div className="w-full max-w-[1150px] mx-auto my-6">
            <div className="border-4 border-[#b2b3dd] rounded-[30px] bg-primary text-center py-6 px-1 w-full">
              <p className="font-inter text-[28px] leading-[58px] text-white">
                Mentor-Matches: Turning Mentorship into Momentum
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#E9333F] flex flex-col items-center text-center py-12 px-6">
        {/* Why Mentorship Matters Section */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h3 className="text-2xl text-white sm:text-3xl md:text-4xl font-bold mt-6 sm:mt-8 text-center mb-16">
            Why Mentorship Matters
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20 justify-center">
            {cardData.map((item, index) => (
              <div
                key={index}
                className="w-full max-w-[400px] h-[234px] bg-white rounded-lg p-6 flex flex-col text-left border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="bg-red-100 w-14 h-14 flex items-center justify-center mb-5 rounded-md">
                  <img src={item.icon || "/placeholder.svg"} alt={item.title} className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-medium font-inter text-[#252B42]">{item.title}</h4>
                <p className="text-sm font-normal mt-2 text-[#252B42]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
