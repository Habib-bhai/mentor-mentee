"use client"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import NavigationHeader from "@/components/nav-graph-header"

export default function ProgramRatings() {
  // Program Ratings data
  const ratingsData = [
    { month: "Jan", "Surveys sent": 25, "Responses received": 22, rating: 5 },
    { month: "Feb", "Surveys sent": 30, "Responses received": 28, rating: 5 },
    { month: "Mar", "Surveys sent": 50, "Responses received": 45, rating: 4.7 },
    { month: "Apr", "Surveys sent": 30, "Responses received": 25, rating: 5 },
    { month: "May", "Surveys sent": 30, "Responses received": 25, rating: 4.8 },
    { month: "Jun", "Surveys sent": 45, "Responses received": 40, rating: 5 },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-r from-primary via-primary to-[#e90104]">
      {/* Header Navigation */}
      <NavigationHeader activeTab="Home" />

      <div className="px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8">
        {/* Program Ratings Section */}
        <div className="bg-primary backdrop-blur-sm rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/20">
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6 sm:mb-8">Program Ratings</h1>
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Section - Satisfaction Chart */}
            <div className="flex-1 bg-white p-4 sm:p-6 rounded-lg">
              <div className="mb-4 sm:mb-6">
                <h2 className="text-3xl sm:text-4xl font-bold text-red-500 mb-2">98.8%</h2>
                <p className="text-red-500 text-base sm:text-lg font-medium">Satisfaction Rates</p>
              </div>
              <div className="h-64 sm:h-80 lg:h-96 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={ratingsData} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                    <XAxis
                      dataKey="month"
                      axisLine={true}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#666" }}
                      stroke="#e5e7eb"
                    />
                    <YAxis
                      domain={[0, 60]}
                      axisLine={true}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#666" }}
                      stroke="#e5e7eb"
                      ticks={[0, 10, 20, 30, 40, 50, 60]}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      iconType="line"
                      wrapperStyle={{ paddingTop: "20px", fontSize: "12px" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Surveys sent"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      dot={{ fill: "#3b82f6", strokeWidth: 2, r: 5 }}
                      activeDot={{ r: 6, fill: "#3b82f6" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="Responses received"
                      stroke="#f97316"
                      strokeWidth={3}
                      dot={{ fill: "#f97316", strokeWidth: 2, r: 5 }}
                      activeDot={{ r: 6, fill: "#f97316" }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              {/* Rating circles below chart */}
              <div className="flex justify-between mt-4 px-2 sm:px-8">
                {ratingsData.map((data, index) => (
                  <div key={index} className="flex flex-col items-center">
                    <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center text-white text-sm font-bold mb-1 shadow-lg">
                      {data.rating.toFixed(1)}
                    </div>
                    <span className="text-xs text-gray-600 font-medium">{data.month}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Section  */}
            <div className="w-full lg:w-96 flex flex-col gap-6">
              {/* Circular Stats */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="bg-purple-900 rounded-full w-32 h-32 flex flex-col items-center justify-center text-white mx-auto">
                  <div className="text-2xl font-bold">220</div>
                  <div className="text-xs text-center px-1">
                    surveys sent
                    <br />
                    since Jan
                    <br />
                    2025
                  </div>
                </div>
                <div className="bg-purple-300 rounded-full w-32 h-32 flex flex-col items-center justify-center text-purple-900 mx-auto">
                  <div className="text-2xl font-bold">4.9</div>
                  <div className="text-xs text-center px-1">
                    average
                    <br />
                    ratings
                  </div>
                </div>
              </div>

              {/* Ratings Legend */}
              <div className="bg-white p-4 rounded-lg">
                <h3 className="font-bold text-gray-900 mb-3">RATINGS EXPLAINED</h3>
                <div className="space-y-1 text-sm">
                  <div>5 = highly satisfied</div>
                  <div>4 = satisfied</div>
                  <div>3 = mildly satisfied</div>
                  <div>2 = dissatisfied</div>
                  <div>1 = highly dissatisfied</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}