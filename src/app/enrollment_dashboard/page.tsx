"use client"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import NavigationHeader from "@/components/nav-graph-header"

export default function EnrollmentsDashboard() {
  
  const enrollmentData = [
    { month: 'Jan', Mentors: 45, Mentees: 55 },
    { month: 'Feb', Mentors: 40, Mentees: 50 },
    { month: 'Mar', Mentors: 60, Mentees: 70 },
    { month: 'Apr', Mentors: 55, Mentees: 65 },
    { month: 'May', Mentors: 80, Mentees: 90 },
    { month: 'Jun', Mentors: 75, Mentees: 85 },
  ]

  const trackData = [
    { name: "The Unbreakable Mindset", cycles: 106 },
    { name: "The Power Play", cycles: 212 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-r from-primary via-primary to-[#e90104]">
      {/* Header Navigation */}
      <NavigationHeader activeTab="Home" />

      <div className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
        {/* Main Content Container */}
        <div className="bg-primary backdrop-blur-sm rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/20">
          {/* Title */}
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">
            Mentorship Enrollments & Active Pairings
          </h1>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Section - Chart and Stats */}
            <div className="flex-1">
              {/* Enrollment Number */}
              <div className="bg-white rounded-lg p-4 sm:p-6 mb-4 sm:mb-6">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-purple-900 mb-2">696</div>
                <div className="text-purple-600 font-medium text-sm sm:text-base">
                  Enrollments since Jan 2024
                </div>
                
                {/* Chart */}
                <div className="h-48 sm:h-64 mt-4 sm:mt-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={enrollmentData} barCategoryGap="20%">
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Legend />
                      <Bar dataKey="Mentors" fill="#3b82f6" name="Mentors" />
                      <Bar dataKey="Mentees" fill="#ef4444" name="Mentees" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Track Table */}
              <div className="bg-white rounded-lg p-4 sm:p-6">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="font-bold text-gray-900 text-sm sm:text-base">TRACK</div>
                  <div className="font-bold text-gray-900 text-sm sm:text-base">Active Cycles</div>
                </div>
                
                {trackData.map((track, index) => (
                  <div key={index} className="grid grid-cols-2 gap-4 py-3 border-t border-gray-200">
                    <div className="text-gray-700 text-sm sm:text-base">{track.name}</div>
                    <div className="font-bold text-gray-900 text-sm sm:text-base">{track.cycles}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Section - Stats Cards */}
            <div className="w-full lg:w-1/3 flex flex-col gap-4 sm:gap-6">
              {/* Average Lifetime Enrollments */}
              <div className="bg-purple-600 rounded-lg p-4 sm:p-6 text-center text-white flex flex-col justify-center items-center h-full">
                <div className="text-3xl sm:text-4xl font-bold mb-1 sm:mb-2">57</div>
                <div className="text-xs sm:text-sm leading-tight">
                  Average<br />
                  Monthly<br />
                  Enrollments
                </div>
              </div>

              {/* Match Success Rate */}
              <div className="bg-red-500 rounded-lg p-4 sm:p-6 text-center text-white flex flex-col justify-center items-center h-full">
                <div className="text-3xl sm:text-4xl font-bold mb-1 sm:mb-2">95.5%</div>
                <div className="text-xs sm:text-sm leading-tight">
                  Match<br />
                  Success<br />
                  Rate
                </div>
              </div>

              {/* Active Pairings */}
              <div className="bg-purple-800 rounded-lg p-4 sm:p-6 text-center text-white flex flex-col justify-center items-center h-full">
                <div className="text-3xl sm:text-4xl font-bold mb-1 sm:mb-2">318</div>
                <div className="text-xs sm:text-sm leading-tight">
                  Active<br />
                  Pairings
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}