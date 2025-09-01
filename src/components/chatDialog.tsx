"use client"

import { useState } from "react"
import { AiOutlineMessage } from "react-icons/ai"
import { FiSend } from "react-icons/fi" // Importing the send icon

const ChatDialog = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("")

  const toggleDialog = () => {
    setIsOpen(!isOpen)
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      // Logic to handle sending the message
      console.log("Sending message:", message)
      setMessage("") // Clear input after sending
    }
  }

  return (
    <div className="relative">
      <button
        onClick={toggleDialog}
        className="fixed bottom-4 right-4 bg-[#5c5ec0] text-white p-3 rounded-full shadow-lg focus:outline-none"
        aria-label="Chat with Mentor-AI"
      >
        <AiOutlineMessage size={24} />
      </button>

      {isOpen && (
        <div className="fixed bottom-16 right-4 w-80 bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="flex justify-between items-center p-4 bg-[#5c5ec0] text-white">
            <h2 className="font-bold">Mentor-AI</h2>
            <button onClick={toggleDialog} className="text-white">
              &times;
            </button>
          </div>

          <div className="p-4 max-h-60 overflow-y-auto">
            <div className="mb-2">
              {/* AI Message */}
              <div className="bg-gray-100 p-2 rounded-lg mb-2 text-gray-800">
                <p>Hey! Mentor-AI here, AI Assistant at Mentor-Matches. Welcome back! How can I help?</p>
              </div>

              {/* User Message (placeholder for user's message) */}
              <div className="bg-blue-200 p-2 rounded-lg text-gray-800">
                <p>This is a sample user message.</p>
              </div>
            </div>
          </div>

          <div className="p-4 border-t">
            <div className="flex flex-col space-y-2">
              <div className="flex">
                <button className="bg-[#5c5ec0] mr-2 text-white text-sm py-1 px-2 rounded hover:bg-[#7073d0] hover:border-2 hover:scale-105 hover:shadow-lg transition-all duration-300">
                  Book a Demo
                </button>
                <button className="bg-[#5c5ec0] text-white text-sm py-1 px-2 rounded hover:bg-[#7073d0] hover:border-2 hover:scale-105 hover:shadow-lg transition-all duration-300">
                  Chat with Rep
                </button>
              </div>
              <div className="flex items-center border rounded-lg overflow-hidden">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border-none px-2 py-1 w-full focus:outline-none text-black"
                />
                <button
                  onClick={handleSendMessage}
                  className="text-white p-2 flex justify-normal items-center"
                  aria-label="Send Message"
                >
                  <FiSend color="#5c5ec0" size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ChatDialog
