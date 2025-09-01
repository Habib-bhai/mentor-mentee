"use client"

import { useEffect, useState } from "react"
import axios from "@/lib/axios"
import Image from "next/image"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"

export interface QuestionnaireOption {
  name: string
  tracks: string[]
}

export interface QuestionnaireQuestion {
  name: string
  options: QuestionnaireOption[]
}

export interface QuestionnaireResponse {
  id: number
  questions: QuestionnaireQuestion[]
}

const useUser = () => {
  // Placeholder for Redux user selector - replace with actual implementation
  return typeof window !== "undefined" ? JSON.parse(localStorage.getItem("user") || "{}") : {}
}

const QuestionnaireScreen = () => {
  const router = useRouter()
  const user = useUser() // Using placeholder user function instead of Redux
  const [questions, setQuestions] = useState<QuestionnaireQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOptions, setSelectedOptions] = useState<{ [key: number]: string }>({})
  const [loading, setLoading] = useState(true)
  const isSubmitDisabled = Object.keys(selectedOptions).length !== questions.length

  useEffect(() => {
    const fetchQuestions = async () => {
      if (!user) return
      const endpoint = user.accountType === "MENTOR" ? "/mentor/questionnaire" : "/mentee/questionnaire"

      try {
        const response = await axios.get<QuestionnaireResponse>(endpoint)
        setQuestions(response.data.questions)
      } catch (err) {
        console.error("Failed to fetch questions:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchQuestions()
  }, [user])

  const handleCheckboxChange = (optionName: string) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [currentIndex]: optionName, // Only allow one selected option per question
    }))
  }

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const handleSubmit = async () => {
    if (!user) return

    const answers = questions.map((question, index) => {
      const selectedAnswer = selectedOptions[index]

      if (!selectedAnswer) {
        throw new Error(`Missing answer for question: "${question.name}"`)
      }

      const matchedOption = question.options.find((opt: QuestionnaireOption) => opt.name === selectedAnswer)

      if (!matchedOption) {
        throw new Error(`Selected answer "${selectedAnswer}" not found in options for question: "${question.name}"`)
      }

      return {
        question: question.name,
        answer: selectedAnswer,
        tracks: matchedOption.tracks,
        other: "",
      }
    })

    const endpoint = user.accountType === "MENTOR" ? "/mentor/answers" : "/mentee/answers"

    try {
      await axios.put(endpoint, { answsers: answers })
      toast.success("Submitted successfully!")
      router.push("/to-be-matched") // Using Next.js router instead of React Router
      if (typeof window !== "undefined") {
        localStorage.setItem("questionnaireFilled", "true")
      }
    } catch (err) {
      console.error("Failed to submit answers:", err)
      toast.error("Failed to submit. Please try again.")
    }
  }

  const currentQuestion = questions[currentIndex]
  const total = questions.length
  const progressPercent = ((currentIndex + 1) / total) * 100

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading questionnaire...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="w-1/2 bg-white p-8 flex flex-col justify-start items-center">
        <Image src="/assets/Group 174.svg" alt="Logo" width={48} height={48} className="mb-10" />

        <p className="text-black text-xl font-medium mb-2">
          Question {currentIndex + 1} of {total}
        </p>

        <div className="w-full h-2 bg-gray-200 rounded-full mb-6">
          <div
            className="h-full bg-red-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <h2 className="text-2xl font-semibold text-center mt-4">{currentQuestion?.name}</h2>
      </div>

      {/* Right panel */}
      <div className="w-1/2 bg-[#290C4A] text-black p-10 flex flex-col justify-between">
        <div className="space-y-6">
          {currentQuestion?.options.map((option: any, idx: number) => (
            <label key={idx} className="block">
              <input
                type="checkbox"
                checked={selectedOptions[currentIndex] === option.name}
                onChange={() => handleCheckboxChange(option.name)}
                className="mr-3 accent-red-500 w-5 h-5"
              />
              <span className="text-lg">{option.name}</span>
            </label>
          ))}
        </div>

        <div className="flex justify-between mt-10">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="px-6 py-3 bg-white text-[#290C4A] font-semibold rounded-md disabled:opacity-50"
          >
            Back
          </button>
          {currentIndex === total - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitDisabled}
              className="px-6 py-3 bg-green-500 text-white font-semibold rounded-md"
            >
              Submit
            </button>
          ) : (
            <button onClick={handleNext} className="px-6 py-3 bg-red-500 text-white font-semibold rounded-md">
              Continue
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default QuestionnaireScreen
