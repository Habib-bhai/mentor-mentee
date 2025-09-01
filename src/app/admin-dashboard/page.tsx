"use client"

import type React from "react"
import { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"
import { FaCheck, FaTimes } from "react-icons/fa"

interface CustomSwitchProps {
  checked: boolean
  onChange: () => void
  disabled?: boolean
}
export interface Company {
  id: number
  name: string
  description: string
  code: string
  menteeQuestionnaire?: { id: number }
  mentorQuestionnaire?: { id: number }
  users: { id: number; firstName: string; lastName: string }[]
  tracks: { id: number; name: string; description: string }[]
}

export interface Person {
  id: number
  firstName: string
  lastName: string
  email: string
  company: { id: number; name: string }
}

export interface Match {
  id: number
  mentee: { id: number; firstName: string; lastName: string }
  mentor: { id: number; firstName: string; lastName: string }
  menteeAccepted: boolean
  mentorAccepted: boolean
}

type Activity = {
  name: string
  description: string
  textContent: string
  link: string
  type: "TEXT"
  month: number
}

const months = [1, 2, 3, 4, 5, 6]

const AdminDashboard = () => {
  const [matchData, setMatchData] = useState<Match[]>([])
  const [companies, setCompanies] = useState<Company[]>([])
  const [mentors, setMentors] = useState<Person[]>([])
  const [mentees, setMentees] = useState<Person[]>([])
  const [loading, setLoading] = useState(true)
  const [autoMatchingEnabled, setAutoMatchingEnabled] = useState(false)
  const [isToggling, setIsToggling] = useState(false)
  const [companyId, setCompanyId] = useState<number | null>(null)
  const [mentorCompanyId, setMentorCompanyId] = useState<number | null>(null)
  const [menteeCompanyId, setMenteeCompanyId] = useState<number | null>(null)
  const [mentorQuestionnaire, setMentorQuestionnaire] = useState<any | null>(null)
  const [menteeQuestionnaire, setMenteeQuestionnaire] = useState<any | null>(null)
  const [selectedTrackCompanyId, setSelectedTrackCompanyId] = useState<number | null>(null)
  const [companyTracks, setCompanyTracks] = useState<any[]>([])
  const [mentorPage, setMentorPage] = useState(1)
  const [mentorPageCount, setMentorPageCount] = useState(1)

  const [menteePage, setMenteePage] = useState(1)
  const [menteePageCount, setMenteePageCount] = useState(1)

  const fetchCompanyTracks = async (id: number) => {
    try {
      const res = await axios.get(`/admin/track/${id}`)
      setCompanyTracks(res.data)
    } catch (err) {
      toast.error("Failed to fetch company tracks")
    }
  }

  useEffect(() => {
    const fetchAppSettings = async () => {
      try {
        const res = await axios.get("/app-settings")
        setAutoMatchingEnabled(res.data.autoMatchingEnabled)
      } catch (error) {
        console.error("Failed to fetch app settings:", error)
      }
    }
    fetchAppSettings()
  }, [])

  const handleTriggerAutoMatching = async () => {
    if (!companyId) {
      toast.error("Please select a company")
      return
    }
    try {
      await axios.post(`/admin/trigger-automatching?companyId=${companyId}`)
      toast.success("Auto-matching successfully triggered!")
    } catch (error: any) {
      console.error(error)
      try {
        const parsed = JSON.parse(error.response.request.response)
        toast.error(parsed.message || "An error occurred")
      } catch {
        toast.error("An unexpected error occurred")
      }
    }
  }

  const fetchMentorQuestionnaire = async (id: number) => {
    try {
      const res = await axios.get(`/admin/questionnaire/mentor/${id}`)
      setMentorQuestionnaire(res.data)
    } catch (err) {
      toast.error("Failed to fetch mentor questionnaire")
    }
  }

  const fetchMenteeQuestionnaire = async (id: number) => {
    try {
      const res = await axios.get(`/admin/questionnaire/mentee/${id}`)
      setMenteeQuestionnaire(res.data)
    } catch (err) {
      toast.error("Failed to fetch mentee questionnaire")
    }
  }

  const toggleAutoMatching = async () => {
    setIsToggling(true)
    try {
      await axios.post("/app-settings/toggle-auto-matching", {
        autoMatchingEnabled: !autoMatchingEnabled,
      })
      setAutoMatchingEnabled((prev) => !prev)
      toast.success("Auto-matching setting updated!")
    } catch (error) {
      console.error(error)
      toast.error("Failed to update setting.")
    } finally {
      setIsToggling(false)
    }
  }

  useEffect(() => {
    const fetchBaseData = async () => {
      try {
        const [matchRes, companiesRes] = await Promise.all([
          axios.get("/admin/match", { params: { limit: 10, page: 1 } }),
          axios.get("/admin/companies", { params: { limit: 10, page: 1 } }),
        ])
        setMatchData(matchRes.data.data)
        setCompanies(companiesRes.data.data ?? companiesRes.data)
      } catch (error) {
        console.error("Error fetching match/companies:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchBaseData()
  }, [])

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const res = await axios.get("/admin/mentors", {
          params: { limit: 10, page: mentorPage },
        })
        setMentors(res.data.data)
        setMentorPageCount(res.data.pageCount)
      } catch (err) {
        toast.error("Failed to fetch mentors")
      }
    }
    fetchMentors()
  }, [mentorPage])

  useEffect(() => {
    const fetchMentees = async () => {
      try {
        const res = await axios.get("/admin/mentees", {
          params: { limit: 10, page: menteePage },
        })
        setMentees(res.data.data)
        setMenteePageCount(res.data.pageCount)
      } catch (err) {
        toast.error("Failed to fetch mentees")
      }
    }
    fetchMentees()
  }, [menteePage])

  if (loading) {
    return <div className="flex items-center justify-center h-screen text-xl">Loading...</div>
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center text-gray-800">Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <DashboardCard title="Matches" count={matchData.length} />
        <DashboardCard title="Companies" count={companies.length} />
        <DashboardCard title="Mentors" count={mentors.length} />
        <DashboardCard title="Mentees" count={mentees.length} />
      </div>

      <div className="mt-8 sm:mt-12">
        <CreateCompanyForm onCreate={(newCompany) => setCompanies((prev) => [newCompany, ...prev])} />
        <AdminForms companies={companies} />
        <MatchSection matches={matchData} />
        <CompanySection companies={companies} />
        <PersonSection
          title="Mentors"
          people={mentors}
          currentPage={mentorPage}
          totalPages={mentorPageCount}
          onPageChange={(page) => setMentorPage(page)}
        />
        <PersonSection
          title="Mentees"
          people={mentees}
          currentPage={menteePage}
          totalPages={menteePageCount}
          onPageChange={(page) => setMenteePage(page)}
        />
      </div>

      <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-10">
        {/* Mentor Section */}
        <div className="bg-white shadow rounded-2xl p-4 sm:p-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">View Mentor Questionnaire</h2>
          <select
            className="border rounded px-3 py-2 w-full text-sm sm:text-base"
            value={mentorCompanyId ?? ""}
            onChange={(e) => {
              const id = Number(e.target.value)
              setMentorCompanyId(id)
              if (id) fetchMentorQuestionnaire(id)
            }}
          >
            <option value="">Select Company</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {mentorQuestionnaire && (
            <div className="space-y-4">
              <h3 className="font-medium text-gray-700 text-sm sm:text-base">
                Questionnaire ID: {mentorQuestionnaire.id}
              </h3>
              {mentorQuestionnaire.questions?.map((q: any, i: number) => (
                <div key={i} className="border p-3 sm:p-4 rounded bg-gray-50">
                  <p className="font-semibold text-gray-800 text-sm sm:text-base">{q.name}</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    {q.options.map((opt: any, j: number) => (
                      <li key={j} className="text-sm">
                        <span className="font-medium">{opt.name}</span>
                        <span className="text-xs sm:text-sm text-gray-600">– Tracks: {opt.tracks.join(", ")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mentee Section */}
        <div className="bg-white shadow rounded-2xl p-4 sm:p-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">View Mentee Questionnaire</h2>
          <select
            className="border rounded px-3 py-2 w-full text-sm sm:text-base"
            value={menteeCompanyId ?? ""}
            onChange={(e) => {
              const id = Number(e.target.value)
              setMenteeCompanyId(id)
              if (id) fetchMenteeQuestionnaire(id)
            }}
          >
            <option value="">Select Company</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          {menteeQuestionnaire && (
            <div className="space-y-4">
              <h3 className="font-medium text-gray-700 text-sm sm:text-base">
                Questionnaire ID: {menteeQuestionnaire.id}
              </h3>
              {menteeQuestionnaire.questions?.map((q: any, i: number) => (
                <div key={i} className="border p-3 sm:p-4 rounded bg-gray-50">
                  <p className="font-semibold text-gray-800 text-sm sm:text-base">{q.name}</p>
                  <ul className="list-disc list-inside mt-2 space-y-1">
                    {q.options.map((opt: any, j: number) => (
                      <li key={j} className="text-sm">
                        <span className="font-medium">{opt.name}</span>
                        <span className="text-xs sm:text-sm text-gray-600"> – Tracks: {opt.tracks.join(", ")}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="bg-white shadow rounded-2xl p-4 sm:p-6 mt-8 sm:mt-10 space-y-4">
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800">View Mentorship Tracks</h2>
        <select
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          value={selectedTrackCompanyId ?? ""}
          onChange={(e) => {
            const id = Number(e.target.value)
            setSelectedTrackCompanyId(id)
            if (id) fetchCompanyTracks(id)
          }}
        >
          <option value="">Select Company</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        {companyTracks.length > 0 && (
          <div className="space-y-4 sm:space-y-6">
            {companyTracks.map((track, index) => (
              <div key={track.id || index} className="border rounded p-3 sm:p-4 bg-gray-50 space-y-3">
                <h3 className="text-base sm:text-lg font-bold text-gray-800">{track.name}</h3>
                <p className="text-sm sm:text-base text-gray-700 italic">{track.description}</p>

                <h4 className="text-sm sm:text-md font-semibold text-gray-700 mt-4">Activities Template:</h4>
                {Array.isArray(track.activitiesTemplate) && track.activitiesTemplate.length > 0 ? (
                  <div className="space-y-3">
                    {track.activitiesTemplate.map((activity: Activity, i: number) => (
                      <div key={i} className="border p-3 rounded bg-white">
                        <p className="text-sm">
                          <strong>Month:</strong> {activity.month}
                        </p>
                        <p className="text-sm">
                          <strong>Name:</strong> {activity.name}
                        </p>
                        <p className="text-sm">
                          <strong>Description:</strong> {activity.description}
                        </p>
                        <p className="text-sm">
                          <strong>Content:</strong> {activity.textContent}
                        </p>
                        <p className="text-sm break-all">
                          <strong>Link:</strong>{" "}
                          <a
                            href={activity.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                          >
                            {activity.link}
                          </a>
                        </p>
                        <p className="text-sm">
                          <strong>Type:</strong> {activity.type}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-sm">No activities found</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SETTINGS SECTION */}
      <div className="mt-12 sm:mt-16 space-y-6 sm:space-y-8">
        {/* Toggle Section */}
        <div className="bg-white shadow rounded-2xl p-4 sm:p-6">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Application Setting</h2>
          <p className="text-sm sm:text-base text-gray-700 mb-2">Activate system auto matching:</p>
          <CustomSwitch checked={autoMatchingEnabled} onChange={toggleAutoMatching} disabled={isToggling} />
        </div>

        {/* Trigger Button Section */}
        <div className="bg-white shadow rounded-2xl p-4 sm:p-6 space-y-4">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Trigger Admin Auto Matching</h2>
          <p className="text-sm sm:text-base text-gray-600">
            Select a company and click the button below to trigger auto-matching for mentors and mentees that haven't
            been matched yet.
          </p>

          <select
            className="border rounded px-3 py-2 w-full text-sm sm:text-base"
            value={companyId ?? ""}
            onChange={(e) => setCompanyId(Number(e.target.value))}
            required
          >
            <option value="">Select Company</option>
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.code}) - {c.users.length} users
              </option>
            ))}
          </select>

          <button
            onClick={handleTriggerAutoMatching}
            className="bg-blue-600 text-white px-4 sm:px-6 py-2 rounded-xl hover:bg-blue-700 transition text-sm sm:text-base"
          >
            Trigger Auto Matching
          </button>
        </div>
      </div>
    </div>
  )
}

const DashboardCard = ({ title, count }: { title: string; count: number }) => (
  <div className="bg-white rounded-2xl shadow p-6 text-center">
    <h2 className="text-xl font-semibold text-gray-700">{title}</h2>
    <p className="mt-2 text-3xl font-bold text-blue-600">{count}</p>
  </div>
)

const CompanySection = ({ companies }: { companies: Company[] }) => (
  <div className="mb-10">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Companies</h2>
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Name</th>
            <th className="px-4 py-2">Description</th>
            <th className="px-4 py-2">Code</th>
            <th className="px-4 py-2">Mentee QID</th>
            <th className="px-4 py-2">Mentor QID</th>
            <th className="px-4 py-2">Users</th>
            <th className="px-4 py-2">Tracks</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => (
            <tr key={company.id} className="border-t">
              <td className="px-4 py-2">{company.id}</td>
              <td className="px-4 py-2">{company.name}</td>
              <td className="px-4 py-2">{company.description}</td>
              <td className="px-4 py-2">{company.code}</td>
              <td className="px-4 py-2">{company.menteeQuestionnaire?.id ?? ""}</td>
              <td className="px-4 py-2">{company.mentorQuestionnaire?.id ?? ""}</td>
              <td className="px-4 py-2">{company.users.map((u) => `${u.firstName} ${u.lastName}`).join(", ")}</td>
              <td className="px-4 py-2">{company.tracks.map((t) => t.name).join(", ")}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

const PersonSection = ({
  title,
  people,
  currentPage,
  totalPages,
  onPageChange,
}: {
  title: string
  people: Person[]
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}) => (
  <div className="mb-10">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">{title}</h2>
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">First Name</th>
            <th className="px-4 py-2">Last Name</th>
            <th className="px-4 py-2">Email</th>
            <th className="px-4 py-2">Company</th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id} className="border-t">
              <td className="px-4 py-2">{person.id}</td>
              <td className="px-4 py-2">{person.firstName}</td>
              <td className="px-4 py-2">{person.lastName}</td>
              <td className="px-4 py-2">{person.email}</td>
              <td className="px-4 py-2">{person.company.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Pagination */}
    {totalPages > 1 && (
      <div className="flex justify-center mt-4 space-x-2">
        {Array.from({ length: totalPages }, (_, idx) => {
          const page = idx + 1
          return (
            <button
              key={page}
              className={`px-3 py-1 rounded ${
                currentPage === page ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
              }`}
              onClick={() => onPageChange(page)}
            >
              {page}
            </button>
          )
        })}
      </div>
    )}
  </div>
)

const CreateCompanyForm = ({
  onCreate,
}: {
  onCreate: (newCompany: Company) => void
}) => {
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await axios.post("/admin/company", {
        name,
        description,
        code,
      })

      onCreate(res.data) // update parent company list
      toast.success(`Company "${name}" created successfully!`)

      setName("")
      setDescription("")
      setCode("")
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create company.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mb-8 sm:mb-10 bg-white p-4 sm:p-6 rounded-lg shadow space-y-4">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Create New Company</h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <input
          type="text"
          placeholder="Company Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          required
        />
        <input
          type="text"
          placeholder="Code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          required
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm sm:text-base"
        disabled={loading}
      >
        {loading ? "Creating..." : "Create Company"}
      </button>
    </form>
  )
}

const MatchSection = ({ matches }: { matches: Match[] }) => (
  <div className="mb-10">
    <h2 className="text-2xl font-semibold text-gray-800 mb-4">Latest Matches</h2>
    <div className="bg-white rounded-lg shadow overflow-x-auto">
      <table className="min-w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-600">
          <tr>
            <th className="px-4 py-2">ID</th>
            <th className="px-4 py-2">Mentee</th>
            <th className="px-4 py-2">Mentor</th>
            <th className="px-4 py-2">Mentee Accepted</th>
            <th className="px-4 py-2">Mentor Accepted</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match.id} className="border-t">
              <td className="px-4 py-2">{match.id}</td>
              <td className="px-4 py-2">
                {match.mentee.firstName} {match.mentee.lastName}
              </td>
              <td className="px-4 py-2">
                {match.mentor.firstName} {match.mentor.lastName}
              </td>
              <td className="px-4 py-2">{match.menteeAccepted ? "Yes" : "No"}</td>
              <td className="px-4 py-2">{match.mentorAccepted ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
)

const AdminForms = ({ companies }: { companies: Company[] }) => {
  return (
    <div className="space-y-10 mt-10">
      <CreateTrackForm companies={companies} />
      <CreateQuestionnaireForm companies={companies} type="mentee" />
      <CreateQuestionnaireForm companies={companies} type="mentor" />
    </div>
  )
}

const CreateTrackForm = ({ companies }: { companies: Company[] }) => {
  const [companyId, setCompanyId] = useState<number | null>(null)
  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [activities, setActivities] = useState<Activity[]>(
    months.map((month) => ({
      name: "",
      description: "",
      textContent: "",
      link: "",
      type: "TEXT",
      month,
    })),
  )

  const handleActivityChange = (month: number, field: keyof Activity, value: string) => {
    setActivities((prev) =>
      prev.map((activity) => (activity.month === month ? { ...activity, [field]: value } : activity)),
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!companyId) return toast.error("Please select a company")

    try {
      const payload = {
        name,
        description,
        activitiesTemplate: activities.map((a) => ({
          ...a,
          setOfTrainings: [], // always empty
        })),
      }

      await axios.post(`/admin/track/${companyId}`, payload)
      toast.success("Track created successfully")
      setName("")
      setDescription("")
      setCompanyId(null)
      setActivities(
        months.map((month) => ({
          name: "",
          description: "",
          textContent: "",
          link: "",
          type: "TEXT",
          month,
        })),
      )
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to create track")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-6 rounded-lg shadow space-y-4 sm:space-y-6">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Create Track</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <select
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          value={companyId ?? ""}
          onChange={(e) => setCompanyId(Number(e.target.value))}
          required
        >
          <option value="">Select Company</option>
          {companies.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name} ({c.code}) - {c.users.length} users
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Track Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          required
        />
        <input
          type="text"
          placeholder="Track Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          required
        />
      </div>

      <div className="space-y-4 sm:space-y-6">
        {activities.map((activity) => (
          <div key={activity.month} className="border p-3 sm:p-4 rounded-md bg-gray-50 space-y-3">
            <h3 className="font-semibold text-gray-700 text-sm sm:text-base">Month {activity.month}</h3>
            <input
              type="text"
              placeholder="Activity Name"
              value={activity.name}
              onChange={(e) => handleActivityChange(activity.month, "name", e.target.value)}
              className="border rounded px-3 py-2 w-full text-sm sm:text-base"
              required
            />
            <input
              type="text"
              placeholder="Activity Description"
              value={activity.description}
              onChange={(e) => handleActivityChange(activity.month, "description", e.target.value)}
              className="border rounded px-3 py-2 w-full text-sm sm:text-base"
              required
            />
            <textarea
              placeholder="Text Content"
              value={activity.textContent}
              onChange={(e) => handleActivityChange(activity.month, "textContent", e.target.value)}
              className="border rounded px-3 py-2 w-full text-sm sm:text-base"
              rows={3}
            />
            <input
              type="text"
              placeholder="Link"
              value={activity.link}
              onChange={(e) => handleActivityChange(activity.month, "link", e.target.value)}
              className="border rounded px-3 py-2 w-full text-sm sm:text-base"
            />
          </div>
        ))}
      </div>

      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm sm:text-base">
        Create Track
      </button>
    </form>
  )
}

const CreateQuestionnaireForm = ({
  companies,
  type,
}: {
  companies: Company[]
  type: "mentor" | "mentee"
}) => {
  const [companyId, setCompanyId] = useState<number | null>(null)
  const [availableTracks, setAvailableTracks] = useState<
    { id: number; name: string; description: string; T: string }[]
  >([])
  const [questions, setQuestions] = useState([
    {
      name: "",
      options: [
        {
          name: "",
          tracks: [] as string[], // store T values like ["T1"]
        },
      ],
    },
  ])

  const addQuestion = () => {
    setQuestions((prev) => [
      ...prev,
      {
        name: "",
        options: [
          {
            name: "",
            tracks: [],
          },
        ],
      },
    ])
  }

  const addOption = (qIdx: number) => {
    const newQs = [...questions]
    newQs[qIdx].options.push({ name: "", tracks: [] })
    setQuestions(newQs)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!companyId) return toast.error("Please select a company")

    // Validate that each option has at least one track selected
    for (let qIdx = 0; qIdx < questions.length; qIdx++) {
      const question = questions[qIdx]
      for (let oIdx = 0; oIdx < question.options.length; oIdx++) {
        const option = question.options[oIdx]
        if (option.tracks.length === 0) {
          return toast.error(
            `Please select at least one track for option "${
              option.name || `#${oIdx + 1}`
            }" in question "${question.name || `#${qIdx + 1}`}".`,
          )
        }
      }
    }

    try {
      await axios.post(`/admin/questionnaire/${type}/${companyId}`, {
        questions,
      })

      toast.success(`${type} questionnaire created successfully`)

      // Reset form
      setCompanyId(null)
      setAvailableTracks([])
      setQuestions([
        {
          name: "",
          options: [
            {
              name: "",
              tracks: [],
            },
          ],
        },
      ])
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Failed to create questionnaire")
    }
  }

  useEffect(() => {
    if (!companyId) return

    const fetchTracks = async () => {
      try {
        const res = await axios.get(`/admin/track/${companyId}`)
        setAvailableTracks(res.data)
      } catch (err) {
        toast.error("Failed to fetch tracks")
      }
    }

    fetchTracks()
  }, [companyId])

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 sm:p-6 rounded-lg shadow space-y-4">
      <h2 className="text-lg sm:text-xl font-semibold text-gray-800 capitalize">Create {type} Questionnaire</h2>

      <select
        className="border rounded px-3 py-2 w-full text-sm sm:text-base"
        value={companyId ?? ""}
        onChange={(e) => setCompanyId(Number(e.target.value))}
        required
      >
        <option value="">Select Company</option>
        {companies.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {questions.map((q, qIdx) => (
        <div key={qIdx} className="border p-3 sm:p-4 rounded space-y-2 bg-gray-50">
          <input
            type="text"
            placeholder="Question Name"
            value={q.name}
            onChange={(e) => {
              const newQs = [...questions]
              newQs[qIdx].name = e.target.value
              setQuestions(newQs)
            }}
            className="border rounded px-3 py-2 w-full text-sm sm:text-base"
          />

          {q.options.map((opt, oIdx) => (
            <div key={oIdx} className="space-y-2">
              <input
                type="text"
                placeholder="Option Name"
                value={opt.name}
                onChange={(e) => {
                  const newQs = [...questions]
                  newQs[qIdx].options[oIdx].name = e.target.value
                  setQuestions(newQs)
                }}
                className="border rounded px-3 py-2 w-full text-sm sm:text-base"
              />

              <div className="flex flex-wrap gap-2 sm:gap-3">
                <p className="text-sm sm:text-base w-full sm:w-auto">Select track for the question:</p>
                {availableTracks.map((track) => {
                  const isChecked = opt.tracks.includes(track.T)

                  return (
                    <label key={track.id} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {
                          const newQs = [...questions]
                          const optionTracks = newQs[qIdx].options[oIdx].tracks

                          if (isChecked) {
                            newQs[qIdx].options[oIdx].tracks = optionTracks.filter((t) => t !== track.T)
                          } else {
                            newQs[qIdx].options[oIdx].tracks.push(track.T)
                          }

                          setQuestions(newQs)
                        }}
                      />
                      <span className="text-xs sm:text-sm">{track.name}</span>
                    </label>
                  )
                })}
              </div>
            </div>
          ))}

          <button type="button" className="text-blue-600 text-sm underline mt-2" onClick={() => addOption(qIdx)}>
            + Add Option
          </button>
        </div>
      ))}

      <button type="button" className="text-blue-600 text-sm underline" onClick={addQuestion}>
        + Add Question
      </button>

      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 text-sm sm:text-base"
      >
        Create {type} Questionnaire
      </button>
    </form>
  )
}

const CustomSwitch: React.FC<CustomSwitchProps> = ({ checked, onChange, disabled }) => {
  return (
    <button
      onClick={onChange}
      disabled={disabled}
      className={`relative w-12 h-6 flex items-center rounded-full transition-colors duration-300 ${
        checked ? "bg-green-500" : "bg-gray-300"
      } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <span
        className={`absolute left-1 top-1 text-white text-xs transition-opacity ${
          checked ? "opacity-0" : "opacity-100"
        }`}
      >
        <FaTimes />
      </span>
      <span
        className={`absolute right-1 top-1 text-white text-xs transition-opacity ${
          checked ? "opacity-100" : "opacity-0"
        }`}
      >
        <FaCheck />
      </span>
      <div
        className={`h-4 w-4 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
          checked ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  )
}

export default AdminDashboard
