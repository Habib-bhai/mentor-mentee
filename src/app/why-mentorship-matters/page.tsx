import React from "react";
import Image from "next/image";

const cardData = [
  {
    icon: '/assets/user-icon.svg',
    title: "Boost Employee Engagement",
    description: "Mentorship builds bridges, transforming the workplace into a hub of excitement and shared vision."
  },
  {
    icon: '/assets/material-symbols_timer.svg',
    title: "Reduce Turnover",
    description: "Strong bonds lead to strong teams. With mentors to guide and support, people feel rooted and valued."
  },
  {
    icon: '/assets/material-symbols_social-leaderboard.svg',
    title: "Cultivate Tomorrow&apos;s Leaders",
    description: "Mentorship accelerates growth, shaping today’s high potentials into tomorrow’s change-makers."
  },
  {
    icon: '/assets/fluent_diversity-20-filled.svg',
    title: "Promote Diversity",
    description: "Mentor-Matches is where different backgrounds and viewpoints come together to create strength in unity."
  },
  {
    icon: '/assets/star-red.svg',
    title: "Elevate Success",
    description: "When employees thrive, organizations do too. We nurture well-being, passion, and even the bottom line!"
  },
  {
    icon: '/assets/solar_cup-bold.svg',
    title: "Champion Social Mobility",
    description: "Opens doors and fosters inclusive work environments, where talent strives regardless of background"
  },
];

const MentorshipMatters = () => {

  return (
    <div className="bg-primary text-[#FCFCFC]">
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-6 sm:mt-8 text-center mb-10">
        Why Mentorship Programs Matters
      </h1>
      <div className="flex flex-col items-center justify-center py-16 bg-white">
        <h3 className="text-[24px] font-bold leading-[32px] text-center text-[#252B42] max-w-[800px] mx-auto mb-12">
          Mentor-Matches Reinvents Mentorship, Blending Human Connection with
          Cutting-Edge Technology to Spark Successful Mentorship Experiences and
          Growth, Every Time.
        </h3>

{/* Grid Section */}
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
  {cardData.map((item, index) => (
    <div
      key={index}
      className="w-[323px] h-[234px] bg-white rounded-lg p-6 flex flex-col text-left border-y border-x"
    >
      <div className="bg-red-100 w-14 h-14 flex items-center justify-center mb-5 rounded-md">
        <Image src={item.icon} alt={item.title} height={40} width={40} className="w-8 h-8 text-red-600 filter-red" />
      </div>
      <h4 className="text-[18px] font-[500] font-inter text-[#252B42]">
        {item.title}
      </h4>
      <p className="text-[14px] font-[400] mt-[7px] text-[#252B42]">
        {item.description}
      </p>
    </div>
  ))}
</div>

      </div>
    </div>
  );
};

export default MentorshipMatters;
