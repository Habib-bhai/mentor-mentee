"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import Image from "next/image"
import axios from "@/lib/axios"

type MatchedUser = {
  id: number
  firstName: string
  lastName: string
}

export type MentorMatchResponse = {
  id: number
  menteeAccepted: boolean
  mentorAccepted: boolean
  mentee: MatchedUser
}

export type MenteeMatchResponse = {
  id: number
  menteeAccepted: boolean
  mentorAccepted: boolean
  mentor: MatchedUser
}

const MatchingProgress = () => {
  const router = useRouter()
  const user = null // Placeholder for Redux user state
  const isItFilled = typeof window !== "undefined" ? localStorage.getItem("questionnaireFilled") : null
  const userType = typeof window !== "undefined" ? localStorage.getItem("user.accountType") : null
  const userName = typeof window !== "undefined" ? localStorage.getItem("user.firstName") : null
  const userLastName = typeof window !== "undefined" ? localStorage.getItem("user.lastName") : null

  const [loadingMatch, setLoadingMatch] = useState(false)
  const [hasAcceptedMatch, setHasAcceptedMatch] = useState(false)
  const [mentorName, setMentorName] = useState<string | null>(null)
  const [menteeName, setMenteeName] = useState<string | null>(null)

  useEffect(() => {
    const fetchMatch = async () => {
      if (userType && isItFilled === "true") {
        setLoadingMatch(true)
        try {
          if (userType === "MENTOR") {
            const res = await axios.get<MentorMatchResponse>("/mentor/match")
            setMenteeName(`${res.data.mentee.firstName} ${res.data.mentee.lastName}`)
            setMentorName(`${userName} ${userLastName}`)
          } else {
            const res = await axios.get<MenteeMatchResponse>("/mentee/match")
            setMentorName(`${res.data.mentor.firstName} ${res.data.mentor.lastName}`)
            setMenteeName(`${userName} ${userLastName}`)
          }
        } catch (err) {
          console.error("Error fetching match:", err)
        } finally {
          setLoadingMatch(false)
        }
      }
    }
    fetchMatch()
  }, [isItFilled, user, userLastName, userName, userType])

  const handleReject = async () => {
    const rejectRoute = userType === "MENTOR" ? "/mentor/match/reject" : "/mentee/match/reject"

    try {
      await axios.post(rejectRoute)
      toast.success("You rejected the match.")
      router.push("/mentorship")
    } catch (err) {
      toast.error("Failed to reject the match. Please try again.")
    }
  }

  const handleProceed = async () => {
    const acceptRoute = userType === "MENTOR" ? "/mentor/match/accept" : "/mentee/match/accept"

    const currentDate = new Date().toISOString()

    try {
      const resp = await axios.post(acceptRoute, { date: currentDate })
      toast.success("Match accepted!")

      const { enrollmentId } = resp.data

      if (enrollmentId === null) {
        setHasAcceptedMatch(true)
      } else {
        router.push("/mentorship")
      }
    } catch (err) {
      toast.error("Failed to accept the match. Please try again.")
    }
  }

  const showMatchUI = isItFilled === "true" && (mentorName || menteeName) && !hasAcceptedMatch
  const waitingForMatch = isItFilled === "true" && (mentorName || menteeName) === null

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Logo Header */}
      <header className="absolute top-6">
        <Image src="/assets/Group 174.svg" alt="Logo" width={40} height={40} className="h-10" />
      </header>

      {/* Circle Fusion BG */}
      <div className="relative w-full max-w-md h-80 flex items-center justify-center mb-6">
        <Image
          src="/assets/bg-circles.png"
          alt="Fusion Background"
          width={400}
          height={320}
          className="absolute w-full h-full object-contain pointer-events-none z-0"
        />
        <div className="flex z-10 space-x-10 items- justify-evenly">
          {/* Mentee Block */}
          <div className="flex flex-col items-center">
            <Image
              src="/assets/MM right silhouette.png"
              alt="Mentee"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full border-4 border-white"
            />
            {!loadingMatch && menteeName && (
              <p className="mt-2 text-sm text-gray-700 font-medium text-center">{menteeName}</p>
            )}
          </div>

          {/* Mentor Block */}
          <div className="flex flex-col items-center">
            <Image
              src="/assets/MM left silhouette.png"
              alt="Mentor"
              width={64}
              height={64}
              className="w-16 h-16 rounded-full border-4 border-white"
            />
            {!loadingMatch && mentorName && (
              <p className="mt-2 text-sm text-gray-700 font-medium text-center">{mentorName}</p>
            )}
          </div>
        </div>
      </div>
      {/* Loading Spinner */}
      {showMatchUI && loadingMatch && (
        <div className="flex flex-col items-center gap-2 mb-6">
          <div className="w-6 h-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-600 text-sm">Finding your match...</p>
        </div>
      )}

      {/* Match Interaction */}
      {showMatchUI && !loadingMatch ? (
        <>
          <h4 className="text-lg font-medium text-gray-700 mb-4">Are you happy with the match?</h4>
          <div className="flex space-x-4 w-full max-w-md">
            <button
              className="w-1/2 px-8 py-2 bg-white text-red-500 border-2 border-red-500 rounded-lg text-base font-semibold hover:bg-red-50 transition"
              onClick={handleReject}
            >
              Reject
            </button>
            <button
              className="w-1/2 px-8 py-2 bg-[#E9333F] text-white rounded-lg text-base font-semibold hover:opacity-90 transition"
              onClick={handleProceed}
            >
              Proceed to the agreement
            </button>
          </div>
        </>
      ) : waitingForMatch ? (
        <div className="text-center px-4 text-gray-700 text-base max-w-md mt-4">
          <p className="mb-2 font-medium text-lg">You are not matched yet</p>
          <p>
            Once you are matched, you will be able to confirm the match with your{" "}
            <span>{userType === "MENTOR" ? "mentee" : "mentor"}</span>. We will let you know as soon as a match is
            found.
          </p>
        </div>
      ) : (
        <div className="text-center px-4 text-gray-700 text-base max-w-md mt-4">
          <p className="mb-2 font-medium text-lg">You have successfully accepted match!</p>
          <p>We are waiting for mentor to accept the match so we can start journey!</p>
        </div>
      )}
    </div>
  )
}

export default MatchingProgress
