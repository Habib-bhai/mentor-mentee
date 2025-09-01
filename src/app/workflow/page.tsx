"use client"
import React, { useEffect } from "react";
import { GiMountainRoad, GiProgression } from "react-icons/gi";
import { BsRobot } from "react-icons/bs";
import { FaLeaf } from "react-icons/fa";
import { LiaUsersSolid } from "react-icons/lia";
import { useRouter } from "next/navigation";

const WorkFlow = () => {
  const router = useRouter();

  useEffect(() => {
    // Scroll to top on component mount
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen flex flex-col min-w-full">
      
      <div className="w-full">
        <h2 className="text-3xl text-center w-full text-black bg-gray-100 py-4 font-bold border-b">
          Mentor-Matches Workflows
        </h2>
        <div className="w-full justify-center items-center flex">
          <section className="mt-8 w-[65%] flex flex-col justify-center items-center">
            <div className="w-full">
              <h4 className="text-lg font-semibold mb-4 bg-primary text-white p-2 rounded-md">
                1. Registration & Profiling Phase
              </h4>
            </div>
            <div className="flex w-full">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Process</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <h5 className="font-semibold mb-2 pl-2">
                  Participants create an account & complete their profiles,
                  specifying:
                </h5>
                <ul className="list-disc pl-6">
                  <li>Personality traits and mentorship goals</li>
                  <li>Energy Scale (high-energy, structured, casual, etc.)</li>
                  <li>
                    Work preferences (e.g., asynchronous vs. real-time
                    communication)
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Integrated Tools</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <h5 className="font-semibold mb-2 pl-2">
                  Personality Analysis:
                </h5>
                <ul className="list-disc pl-6">
                  <li>Whatcar.me for personality evaluation</li>
                  <li>
                    <span className="bold">Data Security</span>ensures secure
                    registration and protects sensitive information
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <div className="w-full justify-center items-center flex">
          <section className="mt-8 w-[65%] flex flex-col justify-center items-center">
            <div className="w-full">
              <h4 className="text-lg font-semibold mb-4 bg-primary text-white p-2 rounded-md">
                2. Matching Phase
              </h4>
            </div>
            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Process</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Custom algorithm:</span>{" "}
                    profiles are fed into a custom algorithm that evaluates
                    personality, energy compatibility and goals, against work
                    preferences feedback
                  </li>
                  <li>
                    <span className="font-bold">Match previews:</span>
                    participants receive an overview of their potential matches
                    (compatibility summary)
                  </li>
                  <li>
                    <span className="font-bold">Matching agreement:</span>
                    participants connect with their preferred matches to reach
                    mutual agreement
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%] ">
                <span className="text-center font-bold">Integrated Tools</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Matching Algorithm:</span>
                    optimized compatibility predictions using results and
                    feedback from the personality evaluation
                  </li>
                  <li>
                    <span className="font-bold">Bias Monitoring:</span> AI tools
                    ensure that matches aren’t influenced by gender, race, and
                    other biases, for an ethical and transparent matching
                  </li>
                </ul>
              </div>
            </div>
            <div className="w-full flex justify-center items-center mt-8 px-4">
              <section className="flex flex-col justify-center items-start border p-5 rounded-md border-primary">
                <h3 className="text-xl font-bold mb-4 text-button">
                  Matching Criteria Explained
                </h3>
                <p className="mb-4">
                  <strong>Expertise & Learning Aspirations:</strong> <br />
                  <span>
                    For the Mentor: What skills, knowledge, and experiences do
                    they bring to the table? For the Mentee: What do they hope
                    to learn from the mentor? We match mentors and mentees based
                    on shared or complementary skills and learning goals.
                  </span>
                </p>
                <p className="mb-4">
                  <strong>Personality Compatibility:</strong> <br />
                  <span>
                    We match mentors and mentees based on personality traits.
                    For example, do they have similar energy types (introvert
                    vs. extrovert)? If someone prefers a structured approach,
                    they may be paired with someone who also prefers that style.
                    Mentors and mentees can indicate whether they would prefer
                    to be matched with someone with similar personalities or
                    complementary ones.
                  </span>
                </p>
                <p className="mb-4">
                  <strong>Shared Values & Life Perspectives:</strong> <br />
                  <span>
                    We assess the alignment of core values (e.g., work-life
                    balance, social impact, continuous learning). For example,
                    if both mentor and mentee emphasize personal growth or
                    creativity, they will be paired to foster deeper
                    connections.
                  </span>
                </p>
                <p className="mb-4">
                  <strong>Passions & Hobbies:</strong> <br />
                  <span>
                    Interests outside of work matter too. If both mentor and
                    mentee have similar hobbies or enjoy the same activities,
                    this can create a stronger and more authentic connection.
                  </span>
                </p>
                <p className="mb-4">
                  <strong>Preferred Style of Interaction:</strong> <br />
                  <span>
                    Some people prefer casual and informal mentorship, while
                    others lean towards more structured and goal-oriented
                    meetings. We match based on how both parties prefer to
                    interact and communicate.
                  </span>
                </p>
              </section>
            </div>
          </section>
        </div>

        <div className="w-full justify-center items-center flex">
          <section className="mt-8 w-[65%] flex flex-col justify-center items-center">
            <div className="w-full">
              <h4 className="text-lg font-semibold mb-4 bg-primary text-white p-2 rounded-md">
                3. Creative 6-Month Journey Phase
              </h4>
            </div>
            {/* <div className="flex w-full">
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Improvements</span>
              </div>
              <div className="flex-1 bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className=" font-bold">Milestone themes:</span> 
                    creative 6-month curriculum
                  </li>
                  <li>
                    <span className=" font-bold">Peer-to-peer sessions:</span> 
                    mentees and mentors can join group discussions and webinars
                    for broader learning
                  </li>
                </ul>
              </div>
            </div> */}
            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Process</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Goal setting: </span>
                    participants meet to align on their mentorship track and
                    objectives, using the Mentor-Matches Mentorship Agreement
                    tool
                  </li>
                  <li>
                    <span className="font-bold">Journey planning: </span>
                    participants plan sessions and milestones, using the
                    Mentor-Matches integrated calendar tool
                  </li>
                  <li>
                    <span className="font-bold">Growth monitoring: </span>
                    participants dive into their mentorship journey, adjusting
                    their approach and celebrating success as they evolve
                    together, leveraging Mentor-Matches built-in tools and
                    learning resources to track milestones and progress
                    throughout the journey
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Integrated Tools</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Learning resources:</span>
                    access to learning materials tailored to agreed objectives,
                    including mini coaching videos (&apos;Sparks&apos;) & personalised
                    tools that recommends additional materials
                  </li>
                  <li>
                    <span className="font-bold">
                      Milestones & notifications:{" "}
                    </span>
                    automated notifications and reminders through integrated
                    tracking tools
                  </li>
                  <li>
                    <span className="font-bold">
                      Video conferencing tools:{" "}
                    </span>
                    options available for mentorship meetings
                  </li>
                  <li>
                    <span className="font-bold"> Collaboration tools: </span>
                    for brainstorming sessions
                  </li>
                  <li>
                    <span className="font-bold">Meeting intelligence: </span>
                    participants can join group discussions and webinars for
                    broader learning
                  </li>
                </ul>
              </div>
            </div>
            <div className="w-full flex justify-center items-center mt-8 px-4">
              <section className="flex flex-col justify-center items-start border p-5 rounded-md border-primary">
                <h3
                  className="text-xl font-bold mt-8 mb-4 text-button cursor-pointer"
                  onClick={() => router.push("/why-mentorship-matters")}
                >
                  How Mentor-Matches Redefines Mentorship in Six Months
                </h3>
                <p className="mb-4">
                  In a world filled with LinkedIn endorsements and transactional
                  Zoom coffee chats, Mentor-Matches dares to reclaim what
                  mentorship was always meant to be: personal, transformative,
                  and unforgettable. This isn&apos;t just another program—it&apos;s a
                  journey designed to kindle the kind of relationships that
                  light up careers, spark innovation, and leave both mentor and
                  mentee profoundly changed.
                </p>
                <p className="mb-4">
                  At the heart of our six-month program lies a creative
                  philosophy that transforms mentorship into an art form.
                </p>
                <ul className="list-disc pl-6 mb-4">
                  <li>
                    <strong>A Framework Rooted in Intentionality:</strong> Six
                    months strikes the perfect balance—long enough to foster
                    deep relationships, yet focused enough to maintain momentum
                    and drive results.
                  </li>
                  <li>
                    <strong>Tailored Matches That Feel Like Magic:</strong>{" "}
                    Using insights from WhatCar.me, we craft matches that
                    resonate on a human level. Shared goals, complementary
                    energies, and aligned values ensure every connection feels
                    authentic.
                  </li>
                  <li>
                    <strong>Focus on Shared Growth:</strong> Unlike
                    transactional programs, Mentor-Matches emphasizes mutual
                    benefit. Mentors grow as leaders, communicators, and
                    networkers, while mentees gain clarity, confidence, and
                    actionable strategies.
                  </li>
                  <li>
                    <strong>Milestone-Driven Creativity:</strong> Each phase is
                    infused with creative touchpoints, from themed milestones to
                    collaborative group sessions. This ensures participants stay
                    engaged and inspired throughout their journey.
                  </li>
                </ul>
                <p>
                  <span className="font-bold">
                    Mentor-Matches is more than a program—it&apos;s a movement
                  </span>
                  . By redefining mentorship as a shared journey of growth and
                  connection, we&apos;re not just shaping careers; we&apos;re shaping
                  lives. For anyone seeking to light their spark—and ignite it
                  in others—this six-month odyssey offers an opportunity like no
                  other.
                </p>
              </section>
            </div>
          </section>
        </div>

        <div className="w-full justify-center items-center flex">
          <section className="mt-8 w-[65%] flex flex-col justify-center items-center">
            <div className="w-full">
              <h4 className="text-lg font-semibold mb-4 bg-primary text-white p-2 rounded-md">
                4. Support Tools and Continuous Engagement
              </h4>
            </div>
            {/* <div className="flex w-full">
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Improvements</span>
              </div>
              <div className="flex-1 bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className=" font-bold">Gamification elements: </span> 
                    offers badges for milestones achieved or feedback provided
                    to enhance engagement
                  </li>
                  <li>
                    <span className=" font-bold">Community forum: </span> 
                    participants can exchange tips and build networks beyond
                    their direct match
                  </li>
                </ul>
              </div>
            </div> */}
            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Features</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>Shared dashboards for progress tracking</li>
                  <li>Automated reminders for sessions and milestones</li>
                  <li>Access to discussion groups or forums</li>
                </ul>
              </div>
            </div>
            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Integrated Tools</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Workflow Automation:</span>
                    automated reminders and notifications
                  </li>
                  <li>
                    <span className="font-bold">Community Forum:</span>
                    integrations create engaging spaces for discussion
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
        <div className="flex mt-5 text-left justify-center ">
          <h4 className="border w-[65%] p-3 rounded-md border-primary">
            Click the link to see the{" "}
            <span
              onClick={() => router.push("/mentorship")}
              className="font-bold cursor-pointer"
            >
              Mentor-Matches Dashboard.
            </span>
          </h4>
        </div>

        <div className="w-full justify-center items-center flex mb-5">
          <section className="mt-8 w-[65%] flex flex-col justify-center items-center">
            <div className="w-full">
              <h4 className="text-lg font-semibold mb-4 bg-primary text-white p-2 rounded-md">
                5. Feedback & Continuous Improvement Phase
              </h4>
            </div>
            {/* <div className="flex w-full">
            <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Improvements</span>
              </div>
              <div className="flex-1 bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    Collect feedback via forms and AI-powered sentiment analysis
                  </li>
                  <li>
                    Use analytics to evaluate mentorship outcomes and improve
                    future matches
                  </li>
                  <li>Share success stories to inspire new participants</li>
                </ul>
              </div>
            </div> */}
            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Process</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Success reviews:</span>
                    participants spend 5 minutes at the end of each session to
                    reflect on their learnings and celebrate achievements
                  </li>
                  <li>
                    <span className="font-bold">
                      Mid-mentorship check-in session:
                    </span>
                    participants meet to reflect on their journey so far and set
                    a positive tone for the second half of the journey
                  </li>
                  <li>
                    <span className="font-bold">Share success stories:</span>
                    to inspire new participants
                  </li>
                  <li>
                    <span className="font-bold"> Experience rating:</span>
                    at the end of the mentorship journey, participants provide
                    feedback on the process, platform, and their mentor/mentee,
                    and can suggest improvements
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex w-full mt-5">
              {/* Left Side */}
              <div className="flex bg-button text-white items-center justify-center p-4  w-[35%]">
                <span className="text-center font-bold">Integrated Tools</span>
              </div>
              {/* Right Side */}
              <div className="flex-1 text-black bg-white p-4 border rounded-md w-full">
                <ul className="list-disc pl-6">
                  <li>
                    <span className="font-bold">Feedback gathered:</span>
                    via forms and AI-powered sentiment analysis
                  </li>
                  <li>
                    <span className="font-bold">Feedback review:</span>
                    analyzes qualitative feedback
                  </li>
                  <li>
                    <span className="font-bold">Analytics: </span>
                    to evaluate mentorship outcomes and improve future matches
                  </li>
                  <li>
                    <span className="font-bold">Data Visualization: </span>
                    tracks mentorship success metrics
                  </li>
                  <li>
                    <span className="font-bold">Predictive Analytics: </span>
                    recommends program refinements based on outcomes.
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </div>

      <section className="min-h-screen flex flex-col min-w-full">
        <h2 className="text-4xl font-bold text-center mb-8">How It Works</h2>

        {/* Row with 2 Circles */}
        <div className="flex flex-wrap justify-center gap-8 mb-8">
          <div className="flex flex-col items-center">
            <div className="w-[275px] h-[275px] bg-primary rounded-full flex flex-col items-center justify-center shadow-md p-5 text-center cursor-pointer hover:border-2 hover:scale-105 hover:shadow-[0_4px_10px_#6F5B84] transition-all duration-300">
              <FaLeaf className="text-white w-12 h-12 mb-1" />
              <h3 className="text-lg font-bold text-white">
                Registration & Profiling
              </h3>
              <p className="text-sm text-white px-3">
                Mentors and mentees sign up, complete detailed profiles, and
                provide insights into their goals, personality, and energy
                levels.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[275px] h-[275px] bg-primary rounded-full flex flex-col items-center justify-center shadow-md p-5 text-center cursor-pointer hover:border-2 hover:scale-105 hover:shadow-[0_4px_10px_#6F5B84] transition-all duration-300">
              <LiaUsersSolid className="text-white w-14 h-14 mb-1" />
              <h3 className="text-lg font-bold text-white mb-1">
                Matching Algorithms
              </h3>
              <p className="text-sm text-white px-3">
                A sophisticated algorithm matches participants based on
                personality, energy, goals, and mutual preferences to ensure
                compatibility.
              </p>
            </div>
          </div>
        </div>

        {/* Row with 3 Circles */}
        <div className="flex flex-wrap justify-center gap-8">
          <div className="flex flex-col items-center">
            <div className="w-[275px] h-[275px] bg-primary rounded-full flex flex-col items-center justify-center shadow-md p-5 text-center cursor-pointer hover:border-2 hover:scale-105 hover:shadow-[0_4px_10px_#6F5B84] transition-all duration-300">
              <GiMountainRoad className="text-white w-14 h-14 mb-1" />
              <h3 className="text-lg font-bold text-white">
                Creative 6-Month Journey
              </h3>
              <p className="text-sm text-white px-3">
                The pair embarks on a guided mentorship program supported by
                advanced tools, curated resources, and structured milestones.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[275px] h-[275px] bg-primary rounded-full flex flex-col items-center justify-center shadow-md p-5 text-center cursor-pointer hover:border-2 hover:scale-105 hover:shadow-[0_4px_10px_#6F5B84] transition-all duration-300">
              <BsRobot className="text-white w-14 h-14 mb-1" />
              <h3 className="text-lg font-bold text-white">Support Tools</h3>
              <p className="text-sm text-white px-3">
                Integrated technologies like video conferencing, note-taking,
                calendars, and collaboration tools facilitate mentorship
                sessions.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-[275px] h-[275px] bg-primary rounded-full flex flex-col items-center justify-center shadow-md p-5 text-center cursor-pointer hover:border-2 hover:scale-105 hover:shadow-[0_4px_10px_#6F5B84] transition-all duration-300">
              <GiProgression className="text-white w-14 h-14 mb-1" />
              <h3 className="text-lg font-bold text-white">
                Feedback & Progress Tracking
              </h3>
              <p className="text-sm text-white px-3">
                Feedback loops and analytics track progress and provide insights
                for refining the program.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="flex justify-center mt-8">
          <button
            className="bg-button text-white px-6 py-3 rounded-md font-bold hover:bg-[#E6002E] 
                hover:border-[#FE0035] hover:border-2 hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Join us
          </button>
        </div>
      </section>

      <div className="w-full flex justify-center items-center mt-8 px-4 mb-8">
        <section className="w-[65%] flex flex-col justify-center items-start">
          <h3 className="text-xl font-bold mb-4">How We Use Tech</h3>
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-2">
              Registration & Profiling Phase
            </h4>
            <ul className="list-disc pl-6">
              <li>
                <strong>WhatCar.me:</strong> Conducts personality evaluations by
                asking participants targeted questions to generate insights into
                their traits. These results feed into the matching algorithm to
                identify compatibility based on personality profiles.
              </li>
              <li>
                <strong>Auth0:</strong> Provides secure authentication and data
                protection during registration, ensuring sensitive participant
                information (e.g., work preferences, energy scales) is stored
                safely.
              </li>
            </ul>
          </div>
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-2">Matching Phase</h4>
            <ul className="list-disc pl-6">
              <li>
                <strong>TensorFlow/PyTorch:</strong> Implements the Gale-Shapley
                algorithm to optimize matches based on personality traits,
                energy scales, and mentorship goals.
              </li>
              <li>
                <strong>Hugging Face Explainability Tools:</strong> Monitors
                matching algorithms to detect and prevent biases. Provides
                transparency on how matches are formed to ensure ethical
                decisions.
              </li>
            </ul>
          </div>
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-2">
              Creative 6-Month Journey Phase
            </h4>
            <ul className="list-disc pl-6">
              <li>
                <strong>Zoom SDK / Microsoft Teams API:</strong> Facilitates
                virtual mentorship sessions, kickoff meetings, and milestone
                check-ins.
              </li>
              <li>
                <strong>Notion:</strong> Provides shared digital workspaces for
                collaboration, goal tracking, and note-taking between mentors
                and mentees.
              </li>
              <li>
                <strong>Miro:</strong> Enables brainstorming and creative
                problem-solving through visual collaboration tools.
              </li>
              <li>
                <strong>Amazon Personalize:</strong> Recommends curated learning
                materials (e.g., books, videos) based on participant goals and
                progress.
              </li>
              <li>
                <strong>Feedly AI:</strong> Curates articles and videos relevant
                to the participant’s mentorship journey.
              </li>
              <li>
                <strong>Fathom AI / Otter.ai:</strong> Records mentorship
                sessions, generating summaries and actionable insights.
              </li>
            </ul>
          </div>
          <div className="mb-6">
            <h4 className="text-lg font-semibold mb-2">
              Support Tools and Continuous Engagement
            </h4>
            <ul className="list-disc pl-6">
              <li>
                <strong>Zapier:</strong> Automates session reminders, milestone
                notifications, and other communication workflows.
              </li>
              <li>
                <strong>Discourse / Slack:</strong> Provides community forums
                for participants to exchange tips, resources, and experiences.
              </li>
              <li>
                <strong>Gamification Features (Customizable):</strong> Awards
                badges and tracks engagement to motivate participants.
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-2">
              Feedback & Continuous Improvement Phase
            </h4>
            <ul className="list-disc pl-6">
              <li>
                <strong>MonkeyLearn:</strong> Analyzes qualitative feedback
                using sentiment analysis to identify patterns and areas for
                improvement.
              </li>
              <li>
                <strong>Tableau:</strong> Tracks mentorship metrics like
                engagement rates, milestone completion, and success stories.
              </li>
              <li>
                <strong>BigML:</strong> Uses predictive analytics to recommend
                refinements to the program based on collected data.
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default WorkFlow;
