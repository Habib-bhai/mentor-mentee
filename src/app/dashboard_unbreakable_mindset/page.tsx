"use client"
import { FaCalendar, FaCog, FaCommentDots } from "react-icons/fa";
import Navbar from "../../components/navbar";
import { useState } from "react";
import Image from "next/image";

export default function Dashboard() {
  const [months, setMonths] = useState([
    { number: 1, title: "Tackling Imposter Syndrome", active: true },
    { number: 2, title: "Managing Stress & Burnout", active: false },
    { number: 3, title: "Navigating Career Pivots", active: false },
    { number: 4, title: "Breaking Bias & Glass Ceilings", active: false },
    { number: 5, title: "Thriving in Uncertainty", active: false },
    { number: 6, title: "Creating a Lasting Legacy", active: false },
  ]);

  const sessions = [
    { title: "The Success Audit", progress: "0%" },
    { title: "Rewriting The Narrative", progress: "0%" },
    { title: "Role-Playing Confidence", progress: "0%" },
  ];

  const sparks = [
    { title: "Owning Self-Doubt & your Expertise", completed: false },
    { title: "Silencing the Inner Critic & Building Self-Trust", completed: false },
    { title: "How to Project Confidence When You Don’t Feel It", completed: false },
  ];

  const toggleMonthActive = (monthNumber: number) => {
    setMonths(months.map(month => ({
      ...month,
      active: month.number === monthNumber
    })));
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-primary via-primary to-[#e90104]">
      {/* Navbar */}
      <Navbar />

      <div className="px-4 sm:px-6 md:px-8 pb-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Left Sidebar */}
          <div className="w-full lg:w-64 xl:w-72 flex-shrink-0">
            {/* Profile Section */}
            <div className="bg-white text-black rounded-2xl p-4 shadow-lg mb-6">
              <div className="flex justify-center gap-4 sm:gap-6">
                {/* Mentor */}
                <div className="text-center flex flex-col items-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mb-2 flex items-center justify-center shadow-md overflow-hidden">
                    <Image
                      src={"/assets/MM right silhouette.png"}
                      alt="Mentor"
                      height={100}
                      width={100}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="text-sm sm:text-base">
                    <div className="text-[#e90104] font-bold">Mentor</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">1st name</div>
                  </div>
                </div>
          
                {/* Mentee */}
                <div className="text-center flex flex-col items-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-200 rounded-full mb-2 flex items-center justify-center shadow-md overflow-hidden">
                    <Image
                      src={"/assets/MM left silhouette.png"}
                      alt="Mentee"
                      height={100}
                      width={100}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <div className="text-sm sm:text-base">
                    <div className="text-[#e90104] font-bold">Mentee</div>
                    <div className="text-xs sm:text-sm text-gray-600 mt-1">1st name</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Menu */}
            <div className="border-2 border-white rounded-2xl p-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-white py-2 px-2 hover:bg-white/10 rounded-lg transition">
                  <FaCalendar className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-base sm:text-lg font-medium">Calendar</span>
                </div>
                <div className="flex items-center gap-3 text-white py-2 px-2 hover:bg-white/10 rounded-lg transition">
                  <FaCog className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-base sm:text-lg font-medium">Resources</span>
                </div>
                <div className="flex items-center gap-3 text-white py-2 px-2 hover:bg-white/10 rounded-lg transition">
                  <FaCommentDots className="w-5 h-5 sm:w-6 sm:h-6" />
                  <span className="text-base sm:text-lg font-medium">Chat</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 h-full">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">The Unbreakable Mindset Track</h1>

              <div className="flex flex-col xl:flex-row gap-6 h-full">
                {/* Monthly Modules */}
                <div className="flex-1 space-y-3 min-w-0">
                  {months.map((month) => (
                    <div
                      key={month.number}
                      className={`p-3 sm:p-4 rounded-lg border-2 flex items-center justify-between cursor-pointer transition-colors ${
                        month.active
                          ? "bg-[#e90104] border-red-500 text-white"
                          : "bg-gray-200 border-gray-300 text-gray-600 hover:bg-gray-300"
                      }`}
                      onClick={() => toggleMonthActive(month.number)}
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm sm:text-base">Month {month.number}</div>
                        <div className="text-xs sm:text-sm">{month.title}</div>
                      </div>
                      <div 
                        className={`w-5 h-5 sm:w-6 sm:h-6 border-2 rounded flex items-center justify-center transition-colors flex-shrink-0 ${
                          month.active 
                            ? "border-white bg-white/20" 
                            : "border-gray-400 hover:border-gray-500"
                        }`}
                      >
                        {month.active && (
                          <svg 
                            className="w-3 h-3 text-white" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth={3} 
                              d="M5 13l4 4L19 7" 
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

               {/* Right Side Columns */}
                <div className="flex-1 flex flex-col md:flex-row gap-6 min-w-0">
                  {/* Sessions & Tasks Column */}
                  <div className="flex-1 min-w-0">
                    <div className="h-20 flex flex-col items-center justify-end mb-2">
                      <div className="text-center">
                        <div className="text-gray-600 text-sm  ">The Power Play</div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#e90104] mb-5">Sessions & Tasks</h2>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {sessions.map((session, index) => (
                        <div
                          key={index}
                          className="bg-purple-900 text-white p-3 sm:p-4 rounded-lg flex items-start justify-between"
                        >
                          <span className="text-sm font-medium break-words flex-1 pr-2">{session.title}</span>
                          <span className="text-sm font-bold flex-shrink-0">{session.progress}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                
                  {/* Vertical Divider*/}
                  <div className="hidden md:flex items-center justify-center">
                    <div className="w-px bg-black h-[calc(100%-5rem)]"></div>
                  </div>
                
                  {/* Sparks Column */}
                  <div className="flex-1 min-w-0">
                    <div className="h-20 flex flex-col items-center justify-end mb-2">
                      <div className="text-center">
                        <div className="text-gray-600 text-sm  ">The Power Play</div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#e90104] mb-5">Sparks</h2>
                      </div>
                    </div>
    
                    <div className="space-y-6">
                      {sparks.map((spark, index) => (
                        <div key={index} className="flex items-start justify-between gap-2">
                          <span className="text-gray-800 text-sm break-words flex-1">
                            {spark.title}
                          </span>
                          <div className="w-5 h-5 border-2 border-gray-400 rounded flex-shrink-0 mt-0.5"></div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}