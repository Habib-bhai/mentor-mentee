"use client"

import type React from "react"
import { useRef, useEffect } from "react"

interface VideoModalProps {
  isOpen: boolean
  onClose: () => void
  videoSrc: string
}

const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose, videoSrc }) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const modalRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isOpen && videoRef.current) {
      videoRef.current.currentTime = 0
      videoRef.current.play().catch((error) => {
        console.error("Video playback failed:", error)
      })
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 bg-black/90 flex items-center justify-center z-[1000]"
      onClick={(e) => e.target === modalRef.current && onClose()}
    >
      <div className="relative w-full max-w-4xl mx-4">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-white text-3xl hover:text-gray-300 z-10"
          aria-label="Close video"
        >
          &times;
        </button>

        {/* Video Container */}
        <div className="relative pt-[56.25%]">
          {" "}
          {/* 16:9 Aspect Ratio */}
          <video
            ref={videoRef}
            controls
            autoPlay
            className="absolute top-0 left-0 w-full h-full rounded-lg shadow-xl"
            muted={false} // Set to true if autoplay issues persist
          >
            <source src={videoSrc} type="video/mp4" />
            Your browser doesn't support HTML5 video.
          </video>
        </div>
      </div>
    </div>
  )
}

export default VideoModal
