"use client"

import type React from "react"
import { useState } from "react"
import { FaPlay, FaTimes, FaCalendarAlt } from "react-icons/fa"

interface DemoModalProps {
  isOpen: boolean
  onClose: () => void
}

const RequestDemoModal: React.FC<DemoModalProps> = ({ isOpen, onClose }) => {
  const [videoModal, setVideoModal] = useState<{ isOpen: boolean; type: "mentor" | "mentee" | null }>({
    isOpen: false,
    type: null,
  })
  const [showCalendly, setShowCalendly] = useState(false)

  const handleVideoClick = (type: "mentor" | "mentee") => {
    setVideoModal({ isOpen: true, type })
  }

  if (!isOpen) return null

  return (
    <>
      {/* Main Demo Modal */}
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40 p-2 sm:p-4">
        <div className="bg-primary rounded-lg p-4 sm:p-6 lg:p-8 w-full max-w-sm sm:max-w-2xl lg:max-w-5xl relative max-h-[95vh] overflow-y-auto">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-gray-300 transition-colors z-10"
          >
            <FaTimes size={20} className="sm:w-6 sm:h-6" />
          </button>

          <div className="text-center mb-6 sm:mb-8 pt-8 sm:pt-0">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-2">Request a Demo</h2>
            <p className="text-base sm:text-lg lg:text-xl text-gray-200">Who are you?</p>
          </div>

          {/* Cards Container - Responsive Layout */}
          <div className="flex flex-col sm:flex-row justify-center items-stretch gap-4 sm:gap-6 lg:gap-8">
            {/* Mentor Card */}
            <div className="bg-white rounded-lg py-6 sm:py-8 px-4 sm:px-6 text-center group hover:shadow-lg transition-shadow w-full sm:w-48 md:w-56 lg:w-64 h-64 sm:h-72 lg:h-80 flex flex-col justify-center">
              <div className="flex flex-col items-center h-full justify-center">
                <button
                  onClick={() => handleVideoClick("mentor")}
                  className="bg-red-600 text-white rounded-full p-3 sm:p-4 hover:bg-red-700 transition-colors mb-4 sm:mb-6"
                >
                  <FaPlay size={16} className="sm:w-5 sm:h-5" />
                </button>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Mentor</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-1 sm:px-2">
                  Finding or connecting with a mentee within your organization
                </p>
              </div>
            </div>

            {/* Mentee Card */}
            <div className="bg-white rounded-lg py-6 sm:py-8 px-4 sm:px-6 text-center group hover:shadow-lg transition-shadow w-full sm:w-48 md:w-56 lg:w-64 h-64 sm:h-72 lg:h-80 flex flex-col justify-center">
              <div className="flex flex-col items-center h-full justify-center">
                <button
                  onClick={() => handleVideoClick("mentee")}
                  className="bg-red-600 text-white rounded-full p-3 sm:p-4 hover:bg-red-700 transition-colors mb-4 sm:mb-6"
                >
                  <FaPlay size={16} className="sm:w-5 sm:h-5" />
                </button>
                <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 sm:mb-6">Mentee</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-1 sm:px-2">
                  Finding or connecting with a mentor within your organization
                </p>
              </div>
            </div>

            {/* Program Overseer Card */}
            <div
              className="bg-white rounded-lg py-6 sm:py-8 px-4 sm:px-6 text-center group hover:shadow-lg transition-shadow cursor-pointer w-full sm:w-48 md:w-56 lg:w-64 h-64 sm:h-72 lg:h-80 flex flex-col justify-center"
              onClick={() => setShowCalendly(true)}
            >
              <div className="flex flex-col items-center h-full justify-center">
                <div className="bg-[#4A1D5A] text-white rounded-full p-3 sm:p-4 mb-4 sm:mb-6">
                  <FaCalendarAlt size={16} className="sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-sm sm:text-lg font-bold text-gray-800 mb-4 sm:mb-6 px-1 sm:px-2 leading-tight">
                  I run or oversee a mentoring program
                </h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed px-1 sm:px-2">
                  Overseeing or creating mentorship program for your company or team. Let's set up a demo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {videoModal.isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-full max-w-sm sm:max-w-2xl lg:max-w-4xl relative max-h-[95vh] overflow-y-auto">
            <button
              onClick={() => setVideoModal({ isOpen: false, type: null })}
              className="absolute top-2 right-2 sm:top-4 sm:right-4 text-gray-600 hover:text-gray-800 transition-colors z-10"
            >
              <FaTimes size={20} className="sm:w-6 sm:h-6" />
            </button>

            <h3 className="text-lg sm:text-2xl font-bold mb-4 text-center pt-8 sm:pt-0">
              {videoModal.type === "mentor" ? "Mentor Experience" : "Mentee Experience"}
            </h3>

            <div className="aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
              <video
                controls
                autoPlay
                className="w-full h-full rounded-lg"
                src={videoModal.type === "mentor" ? `/assets/MMMentorvideo.mp4` : `/assets/MMMenteevideo.mp4`}
              >
                <source
                  src={videoModal.type === "mentor" ? `/assets/MMMentorvideo.mp4` : `/assets/MMMenteevideo.mp4`}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}

      {/* Calendly Modal */}
      {showCalendly && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
          <div className="bg-white rounded-lg p-4 w-full max-w-4xl h-[95vh] relative">
            <button
              onClick={() => setShowCalendly(false)}
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-800 z-10"
            >
              <FaTimes size={20} />
            </button>
            <div className="flex items-center justify-center h-full">
              <p className="text-gray-600">Calendly integration would be loaded here</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default RequestDemoModal
