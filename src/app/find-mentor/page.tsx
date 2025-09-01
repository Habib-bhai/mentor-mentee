"use client"
import React, { useState } from "react";

// Define the type for a question
interface Question {
  id: number;
  question: string;
  options?: string[];
  type: "checkbox" | "text" | "radio";
}

// Define the type for responses
interface Responses {
  [key: number]: Record<string, boolean | string>; // For checkboxes and "Other" text responses
}

// Define the list of questions
const questions: Question[] = [
  {
    id: 1,    
    question:
      "Please confirm you are 18+ years of age (Unfortunately, at this point in time participants need to be over 18 years old)",
    options: [
      ' '
    ],
    type: "checkbox",
  },
  {
    id: 2,    
    question:
      "Which areas would you most like to develop through this mentorship? (Select up to 3)",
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
    id: 3,
    question:
      "What are the major personal or professional milestones you’ve reached, and how have they shaped your ambitions?",
    type: "text",
  },
  {
    id: 4,
    question:
      "What creative talents or personal passions would you like to develop or refine? (Select all that apply)",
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
    id: 5,
    question:
      "What is your vision for the next 3-5 years in your personal or professional life? How do you see mentorship helping you achieve that vision?",
    type: "text",
  },
  {
    id: 6,
    question: "How do you prefer to learn? (Select up to 2)",
    options: [
      "Open-ended discussions and brainstorming",
      "Hands-on, practical learning",
      "Structured guidance with clear goals and feedback",
      "Creative projects and collaborative exercises",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 7,
    question: "How would you like to connect with your mentor? (Select one)",
    options: [
      "Video Calls (Zoom, Teams, etc.)",
      "Messaging/Emails",
      "In-person Meetings (if feasible)",
      "A mix of all the above",
    ],
    type: "checkbox",
  },
  {
    id: 8,
    question:
      "What kind of mentorship engagement are you hoping for? (Select one)",
    options: [
      "Casual, flexible mentorship",
      "Regular, focused mentorship with structured goals",
      "A combination of both",
    ],
    type: "checkbox",
  },
  {
    id: 9,
    question:
      "Which of the following values resonate most with you? (Select all that apply)",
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
    id: 10,
    question:
      "Is there anything you’re hoping to teach or share with your mentor through this relationship? (Select all that apply)",
    options: [
      "New Technologies or Digital Tools",
      "Cultural Competence & Awareness",
      "Social Media & Digital Marketing",
      "Career Transitions or Different Career Paths",
      "Leadership in the Digital Age",
      "Other",
    ],
    type: "checkbox",
  },
  {
    id: 11,
    question:
      "Please take the whatcar.me personality assessment to help us understand your personality preferences. Based on your results, would you prefer to be matched with someone who has a similar personality style, or a complementary one?",
    options: [
      "Similar (I prefer to work with someone with a similar personality to mine)",
      "Complementary (I prefer to work with someone with a complementary personality, balancing my traits)",
      "Either is fine",
    ],
    type: "checkbox",
  },
];

const FindMentor = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [responses, setResponses] = useState<Responses>({});
  const [show, setShow] = useState(false);

  const handleClickBtn = () => {
    setShow(true);
  };

  const handleInputChange = (
    id: number,
    value: Record<string, boolean | string>
  ) => {
    setResponses((prev) => ({
      ...prev,
      [id]: {
        ...(prev[id] || {}),
        ...value,
      },
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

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
                  checked={
                    (responses[question.id]?.[option] as boolean) || false
                  }
                  onChange={(e) =>
                    handleInputChange(question.id, {
                      [option]: e.target.checked,
                    })
                  }
                  className="form-checkbox h-5 w-5 text-primary"
                />
                <span>{option}</span>
              </label>
              {option === "Other" &&
                (responses[question.id]?.[option] as boolean) && (
                  <input
                    type="text"
                    placeholder="Please specify"
                    value={
                      (responses[question.id]?.["OtherValue"] as string) || ""
                    }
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
      );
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
      );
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
                checked={
                  (responses[question.id]?.["selected"] as string) === option
                }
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
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen w-full flex flex-col bg-primary">
      {!show && (
        <div>
          <div className="flex flex-col p-12">
            <h3 className="text-white text-3xl">Find Mentor</h3>
            <span className="text-white font-bold mt-8">
              A transformative journey begins with the right match.
            </span>
            <span className="text-white">
              By considering expertise, personality, and energy styles, we
              ensure that every mentorship is built to last.
            </span>
            <div className="bg-white text-black mt-16 flex flex-col rounded-md text-center p-3 justify-center items-center">
              <span>
                Complete our Mentee questionnaire and we will craft mentorship
                connections that are as aligned with your values and passions as
                they are with your career goals.
              </span>

              <button
                className="border border-black bg-button max-w-32  rounded-md mt-4"
                onClick={handleClickBtn}
              >
                Complete Questionnaire
              </button>
            </div>
          </div>

          <div className="flex flex-row">
            <div className="flex flex-col p-12 bg-white text-black">
              <h3 className="text-black text-2xl mb-4">
                The Mentor-Mentee Matchmaker Rationale
              </h3>

              <p className="font-bold text-xl mb-2">1. Initialization:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  The Mentor-Mentee Matching class initializes with a list of
                  mentors and mentees, their preferences (the traits they value
                  or seek in their counterpart), and the weights for each
                  criterion (e.g., expertise, personality, and values).
                </li>
                <li>
                  The weights determine how much each aspect (expertise,
                  personality, values) contributes to the final match. In the
                  code above, expertise has the highest weight (0.4), indicating
                  that matching expertise levels is most important.
                </li>
              </ul>
              <p className="font-bold text-xl mb-2 mt-5">
                2. Weighted Preference Calculation:
              </p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  The weighted preference function calculates the score based on
                  preferences for each mentor or mentee. It does this by taking
                  each criterion (e.g., expertise, personality, values) and
                  multiplying it by the corresponding weight to get a score.
                </li>
                <li>
                  This score is used to rank the potential matches between
                  mentors and mentees.
                </li>
              </ul>

              <p className="font-bold text-xl mb-2 mt-5">
                3.Gale-Shapley Algorithm:
              </p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  This mentees propose to mentors based on the highest weighted
                  score calculated from the weighted preference function.
                </li>
                <li>
                  Mentors then review the proposals and either accept them (if
                  they have no current match) or compare the new mentee with
                  their existing match. If the new mentee is ranked higher, they
                  will swap mentors.
                </li>
                <li>
                  This process ensures a stable set of matches, where no mentee
                  or mentor would prefer to switch partners based on mutual
                  preferences.
                </li>
              </ul>

              <p className="font-bold text-xl mb-2 mt-5">4. Final Matching:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>
                  The gale-shapley algorithm function runs the proposal and
                  acceptance/rejection process until all mentees are matched
                  with mentors.
                </li>
                <li>
                  The result is a stable and optimal matching based on the
                  provided criteria.
                </li>
              </ul>
            </div>
            <div className="w-[35%] bg-[#6F5B84] align-middle p-4">
              <h4 className="text-white text-xl font-bold mt-12">
                Matching Criteria Breakdown:
              </h4>
              <p className="text-white mt-12">
                <span className="font-bold">
                  Expertise & Learning Aspirations (40%):
                </span>
                The most important factor. Mentees should be paired with mentors
                who have the necessary knowledge and skills.
              </p>
              <p className="text-white mt-12">
                <span className="font-bold">
                  Personality Compatibility (30%):
                </span>
                Ensures that mentors and mentees can communicate effectively and
                get along well, with consideration for their preferences for
                structured or flexible approaches.
              </p>
              <p className="text-white mt-12">
                <span className="font-bold">Values Alignment (30%):</span>
                Ensures that mentors and mentees share core values, which is
                crucial for fostering a meaningful mentoring relationship.
              </p>
            </div>
          </div>
        </div>
      )}

      {show && (
        <div>
          <div className="w-full justify-center items-center flex min-h-full flex-col">
            <h1 className="text-3xl font-bold text-white py-4 px-8 bg-primary text-center">
              Mentee Questionnaire
            </h1>
            <p className="text-white mt-5 mb-5 font-bold">Complete the Mentee Questionnaire and our cutting-edge matching function will identify mentors that are perfect for you!</p>

          </div>
          <div className="bg-white p-8 rounded shadow-md w-full max-w-2xl mx-auto mb-5">
            <p className="text-gray-700 mb-4">
              {questions[currentStep - 1]?.question}
            </p>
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
                <button
                  onClick={handleNext}
                  className="bg-button text-white py-2 px-4 rounded hover:bg-[#E6002E]"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FindMentor;
