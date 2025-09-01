"use client"

import React from "react"
import { useRouter } from "next/navigation"
import RequestDemoModal from "../components/RequestDemoModal"
import TextModal from "../components/TextModal"
import VideoModal from "../components/VideoModal"
import Image from "next/image"

const Home = () => {
  const [isModalOpen, setIsModalOpen] = React.useState(false)
  const [showTextModal, setShowTextModal] = React.useState(false)
  const [modalSections, setModalSections] = React.useState<{ heading: string; body: React.ReactNode }[]>([])

  const router = useRouter()

  const openModal = (sections: { heading: string; body: React.ReactNode }[]) => {
    setModalSections(sections)
    setShowTextModal(true)
  }
  const [isVideoModalOpen, setIsVideoModalOpen] = React.useState(false)

  return (
    <div className="min-h-screen bg-primary text-[#FCFCFC]">
      <div className="flex flex-col md:flex-row justify-between max-w-7xl mx-auto px-6 py-12">
        <div className="md:w-1/2 flex flex-col justify-center space-y-6 text-left">
          {/* Main Title */}
          <h1 className="font-inter font-bold text-[48px] leading-[58px] text-white font-nunito">
            A Creative Mentorship Program, Supercharged with Technology
          </h1>

          {/* Subtitle */}
          <h2 className="font-inter font-normal text-white text-[24px] font-nunito">
            6-Month Expertly Curated Journey Powered <br className="hidden md:inline" />
            By Smart Matching & AI Technology
          </h2>

          {/* Button */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#E9333F] text-white font-bold text-[18px] px-6 py-2 rounded-md hover:border-2 hover:scale-105 hover:shadow-lg transition-all duration-300 w-52 self-start"
          >
            Request a Demo
          </button>
        </div>

        {/* Background visuals */}
        <div className="w-full px-0 md:w-1/2 flex justify-center md:justify-end">
          <Image
            src="/assets/mm-homepage.png"
            alt="Abstract Visual"
            className="w-full h-auto object-contain rounded-lg"
            width={500}
            height={500}
          />
        </div>
      </div>

      {/* Feature Section */}
      <section
        className="w-full px-6 py-12 bg-white flex flex-col items-center justify-center"
        style={{ minHeight: "calc(100vh - 350px)" }}
      >
        <h2 className="font-inter font-normal text-[34px] text-center text-[#FE0035] mb-6">
          Empowering Growth Through Meaningful Connections
        </h2>

        <h4
          className="font-inter font-medium text-[20px] text-center text-[#2C2C33] max-w-3xl mb-8 leading-relaxed"
          style={{ color: "rgba(44, 44, 51, 0.48)" }}
        >
          Mentor-Matches connects professionals with mentors in a creative 6-month program, using smart matching
          algorithms and easy-to-use tools to spark deep connections, light up careers, and leave both mentees and
          mentors profoundly changed.
        </h4>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* First Card - Creative Program */}
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center text-black border border-gray-300 h-full">
            {/* Icon */}
            <div className="bg-gray-200 p-2.5 rounded-lg w-fit">
              <Image height={50} width={50} src="/assets/calendar-icon.svg" alt="Calendar Icon" className="h-10 w-10 text-purple-600" />
            </div>

            {/* Header */}
            <h3 className="font-bold text-[20px] text-[#2C2C33] mt-6 mb-2">Creative 6-month Program</h3>

            {/* Text */}
            <p
              className="font-inter font-medium text-[16px] leading-[24px] text-center"
              style={{ color: "rgba(44, 44, 51, 0.40)" }}
            >
              6-month journey with a perfect balance of structure and flexibility, designed to make learning fun for
              mentors and mentees alike.
            </p>
          </div>

          {/* Second Card - Technology */}
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center text-black border border-gray-300 h-full">
            {/* Icon */}
            <div className="bg-gray-200 p-2.5 rounded-lg w-fit">
              <Image src="/assets/star-icon.svg" width={50} height={50} alt="Star Icon" className="h-10 w-10 text-purple-600" />
            </div>

            {/* Header */}
            <h3 className="font-bold text-[20px] text-[#2C2C33] mt-6 mb-2">Cutting-Edge Technology</h3>

            {/* Text */}
            <p
              className="font-inter font-medium text-[16px] leading-[24px] text-center"
              style={{ color: "rgba(44, 44, 51, 0.40)" }}
            >
              Advanced AI tools and integrated calendars simplify scheduling, progress tracking, and goals setting, so
              you stay connected without the hassle.
            </p>
          </div>

          {/* Third Card - Connections */}
          <div className="bg-white p-6 rounded-lg shadow-md flex flex-col items-center text-center text-black border border-gray-300 h-full">
            {/* Icon */}
            <div className="bg-gray-200 p-2.5 rounded-lg w-fit">
              <img src="/assets/group-of-people-icon.svg" alt="Group Icon" className="h-10 w-10 text-purple-600" />
            </div>

            {/* Header */}
            <h3 className="font-bold text-[20px] text-[#2C2C33] mt-6 mb-2">Meaningful Connections</h3>

            {/* Text */}
            <p
              className="font-inter font-medium text-[16px] leading-[24px] text-center"
              style={{ color: "rgba(44, 44, 51, 0.40)" }}
            >
              Smart algorithms consider goals, experience, and industry to match mentors-mentees, for connections that
              spark growth and success.
            </p>
          </div>
        </div>
      </section>

      <section
        className="flex flex-col md:flex-row items-center justify-evenly gap-6 px-6 py-12 min-h-[200px] md:min-h-[400px] lg:min-h-[500px]"
        style={{
          background: "linear-gradient(to right, #FE0035 0%, #290C4A 50%)",
        }}
      >
        {/* Left side - Video Thumbnail */}
        <div
          className="relative cursor-pointer w-[350px] h-[233px] md:w-[400px] md:h-[267px] lg:w-[450px] lg:h-[300px] mx-auto"
          onClick={() => setIsVideoModalOpen(true)}
        >
          {/* Thumbnail image with play button overlay */}
          <img
            src="/assets/video-example-img.png"
            alt="Video Example"
            className="w-full h-full rounded-lg shadow-lg object-cover"
          />

          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 hover:bg-black/30 transition-all duration-300 rounded-lg">
            <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center hover:scale-110 transition-transform">
              <svg className="w-10 h-10 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right side - Title + Button */}
        <div className="flex flex-col items-center justify-center text-white gap-4 w-full max-w-3xl">
          <h4 className="text-lg md:text-xl lg:text-2xl font-semibold whitespace-normal md:whitespace-nowrap text-center md:text-left">
            Ready to transform your career and empower others?
          </h4>
          <button
            onClick={() => router.push("/demo")}
            className="bg-[#E9333F] text-white font-bold px-6 py-3 rounded-md 
                 hover:bg-[#c62834] transition-all duration-300 text-center"
          >
            Request a Demo
          </button>
        </div>

        {/* Video Modal */}
        <VideoModal
          isOpen={isVideoModalOpen}
          onClose={() => setIsVideoModalOpen(false)}
          videoSrc="/assets/MentorAiVideo.mp4"
        />
      </section>

      {/* How It Works Section */}
      <section className="w-full bg-[#27124A] py-12 flex flex-col items-center pb-24 px-4 md:px-0" id="how-it-works">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-white">How It Works</h2>

        {/* Grid Layout for Items */}
        <div className="px-2 sm:px-4 md:px-6 w-full max-w-[1100px] mx-auto">
          {/* First Row (3 Columns) */}
          <div className="grid gap-6 md:gap-8 grid-cols-1 md:grid-cols-3 mb-8 md:mb-8 md:mt-8">
            {/* Registration & Profiling Card */}
            <div className="border border-white rounded-xl p-5 flex flex-col items-center text-center cursor-pointer transition-all hover:bg-white/10">
              <div className="flex flex-col items-center mb-4">
                <img src="/assets/user-icon.svg" alt="Registration Icon" className="h-12 w-12 mb-3" />
                <h4 className="font-inter font-medium text-lg md:text-[21px] text-white">Registration & Profiling</h4>
              </div>
              <p className="font-inter font-normal text-base md:text-[17px] text-white/50 line-clamp-4 mb-3">
                Mentors and mentees sign up, complete detailed profiles, and provide insights into their goals,
                personality, and energy levels.
              </p>
              <p
                onClick={() =>
                  openModal([
                    {
                      heading: "Participants create an account & complete their profiles, specifying:",
                      body: (
                        <ul className="list-disc list-inside ml-4">
                          <li>Personality traits and mentorship goals</li>
                          <li>Energy scale (high-energy, structured, casual, etc.)</li>
                          <li>Work preferences (e.g., asynchronous vs. real-time)</li>
                        </ul>
                      ),
                    },
                    {
                      heading: "Personality analysis:",
                      body: <p>Uses Whatcar.me for personality evaluation to ensure the best match.</p>,
                    },
                  ])
                }
                className="font-inter font-normal text-base md:text-[17px] text-white/50 underline"
              >
                Learn More
              </p>
            </div>

            {/* Matching Algorithms Card */}
            <div className="border border-white rounded-xl p-6 flex flex-col items-center text-center cursor-pointer transition-all hover:bg-white/10">
              <div className="flex flex-col items-center mb-4">
                <img src="/assets/matching-icon.svg" alt="Matching Icon" className="h-12 w-12 mb-3" />
                <h4 className="font-inter font-medium text-lg md:text-[21px] text-white">Matching Algorithms</h4>
              </div>
              <p className="font-inter font-normal text-base md:text-[17px] text-white/50 line-clamp-4 mb-3">
                A sophisticated algorithm matches participants based on personality, energy, goals, and mutual
                preferences to ensure compatibility.
              </p>
              <p
                onClick={() =>
                  openModal([
                    {
                      heading: "Profile Evaluation:",
                      body: (
                        <ul className="list-disc list-inside ml-4">
                          <li>
                            Profiles are fed into a custom algorithm that evaluates personality, energy compatibility,
                            and goals against work preference feedback.
                          </li>
                        </ul>
                      ),
                    },
                    {
                      heading: "Match Preview and Agreement:",
                      body: (
                        <ul className="list-disc list-inside ml-4">
                          <li>Participants receive an overview of their potential matches (compatibility summary)</li>
                          <li>Participants connect with their preferred matches to reach mutual agreement</li>
                        </ul>
                      ),
                    },
                  ])
                }
                className="font-inter font-normal text-base md:text-[17px] text-white/50 underline"
              >
                Learn More
              </p>
            </div>

            {/* Creative 6-Month Journey Card */}
            <div className="border border-white rounded-xl p-6 flex flex-col items-center text-center cursor-pointer transition-all hover:bg-white/10">
              <div className="flex flex-col items-center mb-4">
                <img src="/assets/path-icon.svg" alt="Journey Icon" className="h-12 w-12 mb-3" />
                <h4 className="font-inter font-medium text-lg md:text-[21px] text-white">Creative 6-Month Journey</h4>
              </div>
              <p className="font-inter font-normal text-base md:text-[17px] text-white/50 line-clamp-4 mb-3">
                The pair embarks on a guided mentorship program supported by advanced tools, curated resources, and
                structured milestones.
              </p>
              <p
                onClick={() =>
                  openModal([
                    {
                      heading: "Goals setting and journey planning:",
                      body: (
                        <ul className="list-disc list-inside ml-4">
                          <li>
                            Participants meet to align on their mentorship track and objectives, using the
                            Mentor-Matches Mentorship Agreement tool
                          </li>
                          <li>
                            Participants plan sessions and milestones, using the Mentor-Matches integrated calendar tool
                          </li>
                        </ul>
                      ),
                    },
                    {
                      heading: "Growth monitoring:",
                      body: (
                        <p>
                          Participants dive into their mentorship journey, adjusting their approach and celebrating
                          success as they evolve together, leveraging Mentor-Matches built-in tools and learning
                          resources to track milestones and progress throughout the journey
                        </p>
                      ),
                    },
                    {
                      heading: "Learning resources:",
                      body: (
                        <ul className="list-disc list-inside ml-4">
                          <li>
                            Participants access learning materials tailored to agreed objectives, including 3-min
                            coaching videos ('Sparks') and coaching articles
                          </li>
                          <li>Participants can join group discussions and webinars for broader learning</li>
                        </ul>
                      ),
                    },
                  ])
                }
                className="font-inter font-normal text-base md:text-[17px] text-white/50 underline"
              >
                Learn More
              </p>
            </div>
          </div>

          {/* Second Row (3 Columns - Support, Image, Feedback) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8 md:mt-16">
            {/* Support Tools Card */}
            <div className="border border-white rounded-xl p-6 flex flex-col items-center text-center cursor-pointer transition-all hover:bg-white/10">
              <div className="flex flex-col items-center mb-4">
                <img src="/assets/tool-icon.svg" alt="Support Tools Icon" className="h-12 w-12 mb-3" />
                <h4 className="font-inter font-medium text-lg md:text-[21px] text-white">Support Tools</h4>
              </div>
              <p className="font-inter font-normal text-base md:text-[17px] text-white/50 line-clamp-4 mb-3">
                Integrated technologies like video conferencing, note-taking, calendars, and collaboration tools
                facilitate mentorship sessions.
              </p>
              <p
                onClick={() =>
                  openModal([
                    {
                      heading: "",
                      body: (
                        <ul className="list-disc list-inside ml-4 space-y-2">
                          <li>
                            <strong>Shared dashboard:</strong> easy-to-use platform tracks mentorship progress and
                            milestones through integrated tracking tools
                          </li>
                          <li>
                            <strong>Automated notifications and reminders</strong> sent through the dashboard
                          </li>
                          <li>
                            <strong>Gamification elements</strong> offer badges for milestone achievements or feedback
                            to enhance engagement
                          </li>
                          <li>
                            <strong>Video conferencing and collaboration tools</strong> available to facilitate
                            mentorship and brainstorming sessions
                          </li>
                        </ul>
                      ),
                    },
                  ])
                }
                className="font-inter font-normal text-base md:text-[17px] text-white/50 underline"
              >
                Learn More
              </p>
            </div>

            {/* Image Card */}
            <div className="flex items-center justify-center w-full h-[300px] md:h-[290px] rounded-xl overflow-hidden border border-white">
              <img
                src="/assets/MM-how-it-works-picture.png"
                alt="Mentorship Process"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Feedback & Progress Tracking Card */}
            <div className="border border-white rounded-xl p-6 flex flex-col items-center text-center cursor-pointer transition-all hover:bg-white/10">
              <div className="flex flex-col items-center mb-4">
                <img src="/assets/feedback-icon.svg" alt="Feedback Icon" className="h-12 w-12 mb-3" />
                <h4 className="font-inter font-medium text-lg md:text-[21px] text-white">
                  Feedback & Progress Tracking
                </h4>
              </div>
              <p className="font-inter font-normal text-base md:text-[17px] text-white/50 line-clamp-4 mb-3">
                Feedback loops and analytics track progress and provide insights for refining the program.
              </p>
              <p
                onClick={() =>
                  openModal([
                    {
                      heading: "",
                      body: (
                        <ul className="list-disc list-inside ml-4 space-y-2">
                          <li>
                            <strong>Success reviews:</strong> participants reflect and celebrate achievements at the end
                            of mentorship sessions
                          </li>
                          <li>
                            <strong>Mid-mentorship review:</strong> participants meet to reflect on their journey so far
                            and set a positive tone for the second half of the journey
                          </li>
                          <li>
                            <strong>Share success</strong> stories to inspire new participants
                          </li>
                          <li>
                            <strong>Experience rating:</strong> participants provide feedback and suggest improvements
                            on the mentorship process, platform, and their mentor/mentee, at the end of the mentorship
                            journey
                          </li>
                          <li>
                            <strong>Feedback gathered</strong> via forms and AI-powered sentiment analysis
                          </li>
                          <li>
                            <strong>Feedback review & Analytics:</strong> evaluation of qualitative feedback and
                            mentorship outcomes, and productive analytics for improvement recommendations based on
                            outcomes
                          </li>
                          <li>
                            <strong>Success metrics:</strong> success metrics tracked in Tableau
                          </li>
                        </ul>
                      ),
                    },
                  ])
                }
                className="font-inter font-normal text-base md:text-[17px] text-white/50 underline"
              >
                Learn More
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#E9333F] flex flex-col items-center text-center py-12 px-6">
        {/* TESTIMONIAL Heading */}
        <h4 className="font-inter font-normal text-[13px] text-white">TESTIMONIAL</h4>

        {/* Testimonial Text with Adjusted Line Height */}
        <p className="font-inter text-[32px] text-white max-w-[700px] leading-[1.4] mt-4">
          Traditional mentoring often falls short, leaving participants feeling unfulfilled. Mentor-Matches
          revolutionizes this experience with an innovative algorithm that combines creativity with personal preferences
          for perfect pairings.
        </p>
        {/* Profile Image Circle */}
        <div
          className="w-20 h-20 rounded-full bg-white mt-6 bg-cover bg-center"
          style={{ backgroundImage: `url(/assets/example-person.png)` }}
        ></div>

        {/* Name Under Profile */}
        <p className="font-inter font-normal text-[17px] text-white mt-4">Ian Klein</p>
      </section>
      {/* Modal - Request a Demo */}
      {isModalOpen && <RequestDemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />}
      {showTextModal && (
        <TextModal isOpen={showTextModal} onClose={() => setShowTextModal(false)} sections={modalSections} />
      )}
    </div>
  )
}

export default Home
