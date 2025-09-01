"use client"

import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import NavigationHeader from "../../components/nav-graph-header"
import { useRouter } from "next/navigation"

export default function CompanyDashboard() {
  const router = useRouter()

  // Sample data for charts
  const barData = [
    { month: "Jan", Mentors: 45, Mentees: 55 },
    { month: "Feb", Mentors: 40, Mentees: 50 },
    { month: "Mar", Mentors: 60, Mentees: 70 },
    { month: "Apr", Mentors: 55, Mentees: 65 },
    { month: "May", Mentors: 80, Mentees: 90 },
    { month: "Jun", Mentors: 75, Mentees: 85 },
  ]

  const lineData = [
    { month: "Jan", line1: 30, line2: 50 },
    { month: "Feb", line1: 45, line2: 40 },
    { month: "Mar", line1: 35, line2: 60 },
    { month: "Apr", line1: 55, line2: 45 },
    { month: "May", line1: 40, line2: 70 },
    { month: "Jun", line1: 65, line2: 55 },
  ]

  const handleNavigation = (path: string) => {
    router.push(path)
  }

  // Define paths for each card and chart
  const cardPaths = {
    activeUsers: "/enrollment_dashboard",
    enrollments: "/enrollment_dashboard",
    engagementRate: "/program_engagement_dashboard",
    completedSessions: "/program_engagement_dashboard",
    averageRating: "/program_rating_dashboard",
    barChart: "/enrollment_dashboard",
    lineChart: "/program_engagement_dashboard",
  }

  return (
    <div className="min-h-screen bg-gradient-to-r from-primary via-primary to-[#e90104]">
      {/* Header Navigation */}
      <NavigationHeader activeTab="Home" />

      <div className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Card 1 - Active Users */}
          <div
            onClick={() => handleNavigation(cardPaths.activeUsers)}
            className="bg-white rounded-lg p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 transition-none">315</div>
            <div className="text-xs sm:text-sm text-gray-600 transition-none">
              Active
              <br />
              Users
            </div>
          </div>

          {/* Card 2 - Enrollments */}
          <div
            onClick={() => handleNavigation(cardPaths.enrollments)}
            className="bg-primary border-2 border-white rounded-lg p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-bold text-white mb-2 transition-none">696</div>
            <div className="text-xs sm:text-sm text-white transition-none">
              Enrollments
              <br />
              Since Jan 2022
            </div>
          </div>

          {/* Card 3 - Engagement Rate */}
          <div
            onClick={() => handleNavigation(cardPaths.engagementRate)}
            className="bg-white rounded-lg p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 transition-none">95.7%</div>
            <div className="text-xs sm:text-sm text-gray-600 transition-none">
              Engagement
              <br />
              Rate
            </div>
          </div>

          {/* Card 4 - Completed Sessions */}
          <div
            onClick={() => handleNavigation(cardPaths.completedSessions)}
            className="bg-primary border-2 border-white rounded-lg p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-bold text-white mb-2 transition-none">96.4%</div>
            <div className="text-xs sm:text-sm text-white transition-none">
              Completed
              <br />
              Sessions
            </div>
          </div>

          {/* Card 5 - Average Rating */}
          <div
            onClick={() => handleNavigation(cardPaths.averageRating)}
            className="bg-white rounded-lg p-4 sm:p-6 text-center cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2 transition-none">4.9</div>
            <div className="text-xs sm:text-sm text-gray-600 transition-none">
              Average
              <br />
              Rating
            </div>
          </div>
        </div>

        {/* Click instruction text */}
        <div className="text-center mt-4 sm:mt-6 mb-4 sm:mb-6">
          <p className="text-white text-base sm:text-lg font-medium">Click on data & charts to learn more</p>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {/* Left Chart - Bar Chart */}
          <div
            onClick={() => handleNavigation(cardPaths.barChart)}
            className="bg-white rounded-lg p-4 sm:p-6 cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} barCategoryGap="20%">
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Legend />
                  <Bar dataKey="Mentors" fill="#3b82f6" name="Mentors" />
                  <Bar dataKey="Mentees" fill="#ef4444" name="Mentees" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Chart - Line Chart */}
          <div
            onClick={() => handleNavigation(cardPaths.lineChart)}
            className="bg-white rounded-lg p-4 sm:p-6 cursor-pointer transition-all duration-300 ease-in-out hover:shadow-lg"
          >
            <div className="h-48 sm:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Line type="monotone" dataKey="line1" stroke="#ef4444" strokeWidth={2} name="Trend 1" />
                  <Line type="monotone" dataKey="line2" stroke="#8b5cf6" strokeWidth={2} name="Trend 2" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
