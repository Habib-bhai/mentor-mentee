"use client"

import type React from "react"

interface TextModalProps {
  isOpen: boolean
  onClose: React.MouseEventHandler<HTMLButtonElement> | undefined
  sections: {
    heading: string
    body: React.ReactNode
  }[]
}

const TextModal = ({ isOpen, onClose, sections }: TextModalProps) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 animate-fadeIn">
      <div className="bg-white rounded-2xl p-8 w-[90%] max-w-3xl relative shadow-lg">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-gray-900 text-3xl">
          &times;
        </button>

        <div className="text-gray-700 font-inter space-y-10">
          {sections.map((section, idx) => (
            <div key={idx}>
              <h3 className="text-[22px] font-bold leading-[30px] text-black mb-4">{section.heading}</h3>
              <div className="space-y-4 text-[17px] font-medium leading-[30px]">{section.body}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TextModal
