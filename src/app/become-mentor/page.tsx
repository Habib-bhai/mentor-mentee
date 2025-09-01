"use client"

import { useState } from "react"

// Define the type for a question
interface Question {
  id: number
  question: string
  options?: string[]
  type: "checkbox" | "text" | "radio"
}

// Define the type for responses
interface Responses {
  [key: number]: Record<string, boolean | string> // For checkboxes and "Other" text responses
}

// Define the list of questions
const questions: Question[] = [
  {
    id: 1,
    question: "What are the top areas in your professional world where you shine? (Select up to 3)",
    options: [
      "Leadership & Management",
      "Public Speaking & Presentation",
      "Communication & Relationships",
      "Strategic Thinking",
      "Personal Branding & Networking",
      "Entrepreneurship, Creativity & Innovation",
      "Emotional Intelligence, Resilience & Well-being",
      "Confidence, Presence & Overcoming Imposter Syndrome",
      "Career Path Exploration",
      "Time Management, Productivity, and Work-life Balance",
      "Decision Making & Problem Solving",
      "Inclusive Leadership & Cultural Awareness",
      "Negotiation Skills",
      "Goal Setting & Vision Planning",
      "Adaptability & Change Management",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 2,
    question: "Which experiences in your life have most defined who you are today? (Select all that apply)",
    options: [
      "International Travel & Cultural Exposure",
      "Overcoming Personal or Professional Challenges",
      "Community Service or Volunteering",
      "Parenthood or Family Life",
      "Major Career Transitions",
      "Entrepreneurship or Launching a Business",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 3,
    question:
      "What creative talents or personal passions could you share with your mentee to inspire them? (Select all that apply)",
    options: [
      "Writing (Creative or Professional)",
      "Photography & Visual Storytelling",
      "Music (Playing, Composing, or Analyzing)",
      "Cooking & Culinary Arts",
      "Fitness, Health & Well-being",
      "Gardening & Nature-based Activities",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 4,
    question:
      "Do you have an unconventional career story that shaped your journey? Share your narrative, and let's hear how it's made you the leader you are today.",
    type: "text",
  },
  {
    id: 5,
    question: "In your role as a mentor, how do you envision your relationship with a mentee? (Select up to 2)",
    options: [
      "Open-ended, casual chats about growth",
      "Hands-on learning experiences",
      "Structured goal-setting and accountability",
      "Creative projects and collaborative exercises",
      "Storytelling and case studies",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 6,
    question: "How would you like to connect with your mentee? (Select one)",
    options: [
      "Video Calls (Zoom, Teams, etc.)",
      "Messaging/Emails",
      "In-person Meetings (if feasible)",
      "A mix of all the above",
    ],
    type: "checkbox",
  },
  {
    id: 7,
    question: "What kind of engagement are you hoping to offer? (Select one)",
    options: [
      "Casual, flexible mentorship",
      "Regular, focused mentorship with structured goals",
      "A combination of both",
    ],
    type: "checkbox",
  },
  {
    id: 8,
    question: "Which of the following values do you hold closest to your heart? (Select all that apply)",
    options: [
      "Empathy & Emotional Intelligence",
      "Work-Life Balance & Well-being",
      "Innovation & Creativity",
      "Social Impact & Community Engagement",
      "Lifelong Learning & Growth Mindset",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 9,
    question: "Is there anything you're hoping to learn or discover from your mentee? (Select all that apply)",
    options: [
      "New Technologies or Digital Tools",
      "Cultural Competence & Awareness",
      "Social Media & Digital Marketing",
      "Managing Career Transitions",
      "Work-Life Balance Strategies",
      "Leadership in the Digital Age",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 10,
    question: "In a mentorship relationship, how would you describe your leadership style? (Select one)",
    options: [
      "Inspiring Leader: I lead by motivating and inspiring others to achieve their best, fostering a sense of purpose.",
      "Results-Oriented Leader: I focus on achieving goals with a clear structure, rewarding performance and holding people accountable.",
      "Supportive Leader: I lead by prioritizing the well-being and growth of my team, offering support and guidance whenever needed.",
      "Collaborative Leader: I thrive on teamwork and believe in making decisions together, encouraging input from others at every step.",
      "Decisive Leader: I take charge and make clear, quick decisions, guiding others with a firm hand when necessary.",
      "Coaching Leader: I empower others to reach their potential by helping them learn and grow, guiding them through challenges.",
    ],
    type: "checkbox",
  },
  {
    id: 11,
    question:
      "Think back to a moment when you overcame a career challenge. How did that shape your leadership and mentorship philosophy?",
    type: "text",
  },
  {
    id: 12,
    question:
      "Based on your personality assessment, would you prefer to be matched with someone who has a similar personality style, or a complementary one?",
    options: [
      "Similar (I prefer to work with someone with a similar personality to mine)",
      "Complementary (I prefer to work with someone with a complementary personality, balancing my traits)",
      "Either is fine",
    ],
    type: "checkbox",
  },
]

const BecomeMentor = () => {
  const [currentStep, setCurrentStep] = useState(1)
  const [responses, setResponses] = useState<Responses>({})
  const [show, setShow] = useState(false)

  const handleClickBtn = () => {
    setShow(true)
  }

  const handleInputChange = (id: number, value: Record<string, boolean | string>) => {
    setResponses((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || {}),
        ...value,
      },
    }))
  }

  const handleNext = () => {
    if (currentStep < questions.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const renderQuestion = (question: Question) => {
    if (question.type === "checkbox" && question.options) {
      return (
        <div className="flex flex-col space-y-2">
          {question.options.map((option) => (
            <div key={option}>
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  value={option}
                  color="#290C4A"
                  checked={(responses[question.id]?.[option] as boolean) || false}
                  onChange={(e) =>
                    handleInputChange(question.id, {
                      [option]: e.target.checked,
                    })
                  }
                  className="form-checkbox h-5 w-5 text-primary"
                />
                <span>{option}</span>
              </label>
              {option === "Other" && (responses[question.id]?.[option] as boolean) && (
                <input
                  type="text"
                  placeholder="Please specify"
                  value={(responses[question.id]?.["OtherValue"] as string) || ""}
                  onChange={(e) =>
                    handleInputChange(question.id, {
                      OtherValue: e.target.value,
                    })
                  }
                  className="mt-2 p-2 border border-gray-300 rounded w-full"
                />
              )}
            </div>
          ))}
        </div>
      )
    }

    if (question.type === "text") {
      return (
        <div className="flex flex-col">
          <textarea
            placeholder="Enter your answer here..."
            value={(responses[question.id]?.["text"] as string) || ""}
            onChange={(e) =>
              handleInputChange(question.id, {
                text: e.target.value,
              })
            }
            className="mt-2 p-2 border border-gray-300 rounded w-full"
          />
        </div>
      )
    }

    if (question.type === "radio" && question.options) {
      return (
        <div className="flex flex-col space-y-2">
          {question.options.map((option) => (
            <label key={option} className="flex items-center space-x-2">
              <input
                type="radio"
                name={`question-${question.id}`}
                value={option}
                checked={(responses[question.id]?.["selected"] as string) === option}
                onChange={() =>
                  handleInputChange(question.id, {
                    selected: option,
                  })
                }
                className="form-radio"
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      )
    }

    return null
  }

  return (
    <div className="min-h-screen w-full flex flex-col bg-primary">
      {!show && (
        <div>
          <div className="flex flex-col p-12">
            <h3 className="text-white text-3xl">Become a Sponsor Company</h3>
            <span className="text-white font-bold mt-8">A transformative journey begins with the right match.</span>
            <span className="text-white">
              By considering expertise, personality, and energy styles, we ensure that every mentorship is built to
              last.
            </span>
            <div className="bg-white mt-16 flex flex-col text-left rounded-md p-3 justify-center items-center">
              <p className="text-left w-full mt-2">
                Elevate your company's impact with Mentor Matches, a mentorship program designed to spark innovation and
                empower talent.
              </p>
              <p className="text-left w-full mt-2">
                This is an opportunity to champion social mobility by connecting professionals with individuals from
                underserved backgrounds, opening doors to new opportunities and transformative growth.
              </p>
              <p className="text-left w-full mt-2">
                With a sleek, tech-driven platform, Mentor Matches makes it effortless to build meaningful relationships
                that inspire collaboration and creativity.
              </p>
              <p className="text-left w-full mt-2">
                As a sponsor, you'll align with cutting-edge innovation, foster diversity, and position your company as
                a leader in nurturing the next generation of changemakers. Ready to leave your mark? Let's create
                connections that matter.
              </p>
              <p className="text-left w-full mt-2">
                Complete our Mentor questionnaire and we will craft mentorship connections that are aligned with your
                values and passions, giving you the opportunity to change someone's life.
              </p>

              <button
                className="border border-black bg-button max-w-32 text-white rounded-md mt-4"
                onClick={handleClickBtn}
              >
                Complete Questionnaire
              </button>
            </div>
          </div>

          <div className="flex flex-row">
            <div className="flex flex-col p-12 bg-white">
              <h3 className="text-black text-2xl mb-4">The Mentor-Mentee Matchmaker Rationale</h3>
              <p className="font-bold text-xl mb-2">1. Initialization:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  The Mentor-Mentee Matching class initializes with a list of mentors and mentees, their preferences
                  (the traits they value or seek in their counterpart), and the weights for each criterion (e.g.,
                  expertise, personality, and values).
                </li>
                <li>
                  The weights determine how much each aspect (expertise, personality, values) contributes to the final
                  match. In the code above, expertise has the highest weight (0.4), indicating that matching expertise
                  levels is most important.
                </li>
              </ul>
              <p className="font-bold text-xl mb-2 mt-5">2. Weighted Preference Calculation:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  The weighted preference function calculates the score based on preferences for each mentor or mentee.
                  It does this by taking each criterion (e.g., expertise, personality, values) and multiplying it by the
                  corresponding weight to get a score.
                </li>
                <li>This score is used to rank the potential matches between mentors and mentees.</li>
              </ul>

              <p className="font-bold text-xl mb-2 mt-5">3.Gale-Shapley Algorithm:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  This mentees propose to mentors based on the highest weighted score calculated from the weighted
                  preference function.
                </li>
                <li>
                  Mentors then review the proposals and either accept them (if they have no current match) or compare
                  the new mentee with their existing match. If the new mentee is ranked higher, they will swap mentors.
                </li>
                <li>
                  This process ensures a stable set of matches, where no mentee or mentor would prefer to switch
                  partners based on mutual preferences.
                </li>
              </ul>

              <p className="font-bold text-xl mb-2 mt-5">4. Final Matching:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  The gale-shapley algorithm function runs the proposal and acceptance/rejection process until all
                  mentees are matched with mentors.
                </li>
                <li>The result is a stable and optimal matching based on the provided criteria.</li>
              </ul>
            </div>
            <div className="w-[35%] bg-[#6F5B84] align-middle p-4">
              <h4 className="text-white text-xl font-bold mt-12">Matching Criteria Breakdown:</h4>
              <p className="text-white mt-12">
                <span className="font-bold">Expertise & Learning Aspirations (40%):</span>
                The most important factor. Mentees should be paired with mentors who have the necessary knowledge and
                skills.
              </p>
              <p className="text-white mt-12">
                <span className="font-bold">Personality Compatibility (30%):</span>
                Ensures that mentors and mentees can communicate effectively and get along well, with consideration for
                their preferences for structured or flexible approaches.
              </p>
              <p className="text-white mt-12">
                <span className="font-bold">Values Alignment (30%):</span>
                Ensures that mentors and mentees share core values, which is crucial for fostering a meaningful
                mentoring relationship.
              </p>
            </div>
          </div>
        </div>
      )}

      {show && (
        <div>
          <div className="w-full justify-center items-center flex min-h-full">
            <h1 className="text-3xl font-bold text-white py-4 px-8 bg-primary text-center">Mentor Questionnaire</h1>
          </div>
          <div className="bg-white p-8 rounded shadow-md w-full max-w-2xl mx-auto mb-5">
            <p className="text-gray-700 mb-4">{questions[currentStep - 1]?.question}</p>
            {renderQuestion(questions[currentStep - 1])}
            <div className="mt-6 flex justify-between">
              <button
                onClick={handleBack}
                disabled={currentStep === 1}
                className="bg-gray-300 text-gray-700 py-2 px-4 rounded hover:bg-gray-400 disabled:opacity-50"
              >
                Back
              </button>
              {currentStep === questions.length ? (
                <button
                  onClick={() => console.log(responses)}
                  className="bg-button text-white py-2 px-4 rounded hover:bg-[#E6002E]"
                >
                  Submit
                </button>
              ) : (
                <button onClick={handleNext} className="bg-button text-white py-2 px-4 rounded hover:bg-[#E6002E]">
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default BecomeMentor
