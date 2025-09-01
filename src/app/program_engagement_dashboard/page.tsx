"use client"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import NavigationHeader from "@/components/nav-graph-header"

export default function EngagementChart() {
  const engagementData = [
    { 
      month: 'Jan', 
      'Sessions completion rate': 98.9, 
      'Tasks completion rate': 95.0, 
      'Sparks view rate': 100.0 
    },
    { 
      month: 'Feb', 
      'Sessions completion rate': 98.2, 
      'Tasks completion rate': 95.0, 
      'Sparks view rate': 99.8 
    },
    { 
      month: 'Mar', 
      'Sessions completion rate': 97.5, 
      'Tasks completion rate': 97.2, 
      'Sparks view rate': 99.9 
    },
    { 
      month: 'Apr', 
      'Sessions completion rate': 97.8, 
      'Tasks completion rate': 98.1, 
      'Sparks view rate': 99.5 
    },
    { 
      month: 'May', 
      'Sessions completion rate': 100.0, 
      'Tasks completion rate': 97.7, 
      'Sparks view rate': 99.8 
    },
    { 
      month: 'Jun', 
      'Sessions completion rate': 99.2, 
      'Tasks completion rate': 98.9, 
      'Sparks view rate': 99.9 
    },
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
            Program Engagement
          </h1>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Section - Chart */}
            <div className="flex-1 bg-white p-4 sm:p-6 rounded-lg">
              {/* Title */}
              <div className="mb-4 sm:mb-6">
                <h2 className="text-3xl sm:text-4xl font-bold text-red-500 mb-2">97%+</h2>
                <p className="text-red-500 text-base sm:text-lg font-medium">
                  Engagement Rate since January 2024
                </p>
              </div>

              {/* Chart */}
              <div className="h-64 sm:h-80 lg:h-96 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart 
                    data={engagementData} 
                    margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
                    barCategoryGap="15%"
                  >
                    <XAxis 
                      dataKey="month" 
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <YAxis 
                      domain={[92, 101]}
                      tickFormatter={(value) => `${value}%`}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: '#666' }}
                    />
                    <Legend 
                      verticalAlign="bottom" 
                      height={36}
                      iconType="rect"
                      wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
                    />
                    <Bar 
                      dataKey="Sessions completion rate" 
                      fill="#ef4444" 
                      name="Sessions completion rate"
                      radius={[2, 2, 0, 0]}
                    />
                    <Bar 
                      dataKey="Tasks completion rate" 
                      fill="#1e293b" 
                      name="Tasks completion rate"
                      radius={[2, 2, 0, 0]}
                    />
                    <Bar 
                      dataKey="Sparks view rate" 
                      fill="#8b5cf6" 
                      name="Sparks view rate"
                      radius={[2, 2, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Section - Stats Cards */}
            <div className="w-full lg:w-96 flex flex-col gap-6 sm:gap-8">
              {/* Average Lifetime Enrollments */}
              <div className="bg-purple-600 rounded-lg p-5 sm:p-7 text-center text-white">
                <div className="text-3xl sm:text-4xl font-bold mb-2">19</div>
                <div className="text-xs sm:text-sm">
                 missed/ delayed<br/>
                 sessions<br/>
                 (out of 1908 sessions)
                </div>
              </div>

              {/* Match Success Rate */}
              <div className="bg-red-500 rounded-lg p-5 sm:p-7 text-center text-white">
                <div className="text-3xl sm:text-4xl font-bold mb-2">86</div>
                <div className="text-xs sm:text-sm">
                  missed/ delayed<br />
                  tasks<br />
                  (out of 2862 tasks)
                </div>
              </div>

              {/* Active Pairings */}
              <div className="bg-purple-800 rounded-lg p-5 sm:p-7 text-center text-white ">
                <div className="text-3xl sm:text-4xl font-bold mb-2">2</div>
                <div className="text-xs sm:text-sm">
                  delayed<br />
                  sparks views<br/>
                  (out of 4770 sparks)
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}