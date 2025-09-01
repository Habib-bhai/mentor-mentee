"use client"
import React, { useEffect, useState, useCallback } from "react";
import {
  FaHome,
  FaCalendarAlt,
  FaInbox,
  FaUserFriends,
  FaSignOutAlt,
  FaSearch,
  FaVideo,
  FaStickyNote,
  FaFeatherAlt,
  FaBolt,
  FaComments,
  FaMap,
} from "react-icons/fa";
import { BsBook } from "react-icons/bs";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import axios from "@/lib/axios";
import { toast } from "react-toastify";
import Image from "next/image";

const menuItems = [
  { key: "home", label: "Home", icon: <FaHome /> },
  { key: "plan", label: "My Learning Plan", icon: <BsBook /> },
  { key: "calendar", label: "Calendar", icon: <FaCalendarAlt /> },
  { key: "inbox", label: "Inbox", icon: <FaInbox /> },
  { key: "connections", label: "Mentor / Mentee", icon: <FaUserFriends /> },
];

const resources = [
  { label: "Zoom", icon: <FaVideo /> },
  { label: "Notion", icon: <FaStickyNote /> },
  { label: "Fanthom", icon: <FaFeatherAlt /> },
  { label: "Zapier", icon: <FaMap /> },
  { label: "Feedback", icon: <FaComments /> },
  { label: "Sparks Training", icon: <FaBolt /> },
];

interface TrainingItem {
  name: string;
  id: number;
  textContent: string;
  type: string; // You can replace with literal union: "TEXT" | "VIDEO" | etc.
  scheduleLink: string;
  setOfTrainings: string[];
}

interface Resource {
  id: number;
  name: string;
  text: string;
  links: string[];
  courseId: number;
  month: number;
}

interface PartnerDetails {
  id: number;
  firstName: string;
  lastName: string;
}

interface EnrollmentData {
  enrollmentId: number;
  month1: TrainingItem[];
  month2: TrainingItem[];
  month3: TrainingItem[];
  month4: TrainingItem[];
  month5: TrainingItem[];
  month6: TrainingItem[];
  enrollmentDate: string;
  activitiesDoneIds: number[];
  percentages: {
    month1: number;
    month2: number;
    month3: number;
    month4: number;
    month5: number;
    month6: number;
  };
  startsAt: string;
  resources: Resource[];
  partnerDetails: PartnerDetails;
}

const Dashboard = () => {
  const [selectedMenu, setSelectedMenu] = useState("home");
  const [expandedMonth, setExpandedMonth] = useState<number | null>(null);
  const [enrollment, setEnrollment] = useState<EnrollmentData | null>(null);
  const userType = localStorage.getItem("user.accountType");
  const userName = localStorage.getItem("user.firstName");
  const userLastName = localStorage.getItem("user.lastName");

  const fetchEnrollment = useCallback(async () => {
    try {
      const endpoint =
        userType === "MENTOR" ? "/mentor/enrollment" : "/mentee/enrollment";
      const res = await axios.get<EnrollmentData>(endpoint);
      setEnrollment(res.data);
    } catch (err) {
      toast.error("Failed to fetch enrollment data.");
    }
  }, [userType]);

  useEffect(() => {
    if (userType) {
      fetchEnrollment();
    }
  }, [fetchEnrollment, userType]);

  return (
    <div className="flex min-h-screen bg-[#F5F5F5]">
      <div className="w-[244px] bg-white border-r flex flex-col justify-between py-6">
        <div>
          <div className="flex justify-center mb-8">
            <Image src={"/assets/Group 174.svg"} alt="Logo" height={50} width={100} className="h-10 w-auto" />
          </div>
          <nav className="flex flex-col items-center space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.key}
                className={`w-[80%] flex items-center px-4 py-2 text-sm font-medium gap-3 rounded-md ${
                  selectedMenu === item.key
                    ? "bg-red-500 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => setSelectedMenu(item.key)}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </nav>
        </div>
        <button className="flex items-center gap-3 px-6 py-3 text-sm text-gray-700 hover:bg-gray-100">
          <FaSignOutAlt />
          Logout
        </button>
      </div>

      <div className="flex-1 p-4 sm:p-6">
        <div className="flex flex-col lg:flex-row justify-between gap-4 mb-6">
          <div className="flex items-center bg-white rounded-md px-4 py-2 w-full shadow-sm">
            <FaSearch className="text-gray-500 mr-2" />
            <input
              type="text"
              placeholder="Search"
              className="w-full outline-none text-sm"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            {userType &&
              enrollment &&
              ["MENTEE", "MENTOR"].map((role) => {
                const isCurrentUser = role === userType;
                const fullName = isCurrentUser
                  ? `${userName} ${userLastName}`
                  : `${enrollment.partnerDetails.firstName} ${enrollment.partnerDetails.lastName}`;

                return (
                  <div
                    key={role}
                    className="bg-white rounded-lg shadow-sm p-2 flex items-center w-full sm:w-[253px] h-[50px] gap-3"
                  >
                    <Image
                      src={"/assets/example-person.png"}
                      alt={role}
                      height={40}
                      width={40}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-xs text-gray-500">{role}</p>
                      <p className="text-sm font-semibold text-gray-800">
                        {fullName}
                      </p>
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="flex flex-col space-y-3 mb-6">
          {enrollment &&
            Array.from({ length: 6 }, (_, i) => i + 1).map((monthNumber) => {
              const isExpanded = expandedMonth === monthNumber;
              const key = `month${monthNumber}` as keyof EnrollmentData;
              const value = enrollment[key];
              const activities = Array.isArray(value) ? value : [];

              return (
                <div key={monthNumber} className="bg-white rounded-md shadow">
                  <button
                    className={`w-full text-left px-5 py-3 text-sm font-medium rounded-md ${
                      isExpanded ? "bg-red-500 text-white" : "text-gray-700"
                    }`}
                    onClick={() =>
                      setExpandedMonth(isExpanded ? null : monthNumber)
                    }
                  >
                    Month {monthNumber}
                  </button>

                  {isExpanded && (
                    <div className="px-5 py-4 border-t text-sm text-gray-800 space-y-4">
                      {activities.length === 0 ? (
                        <p>
                          No activities yet. Your mentor haven't created
                          activity for this month.
                        </p>
                      ) : (
                        activities.map((activity: any) => (
                          <div
                            key={activity.id}
                            className="border rounded-md p-4 bg-gray-50"
                          >
                            <p className="font-semibold text-base">
                              {activity.name}
                            </p>
                            <p className="text-gray-600">
                              {activity.textContent}
                            </p>
                            {activity.scheduleLink && (
                              <p>
                                <strong>Schedule:</strong>{" "}
                                <a
                                  href={activity.scheduleLink}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="text-blue-600 underline"
                                >
                                  {activity.scheduleLink}
                                </a>
                              </p>
                            )}
                            {activity.setOfTrainings?.length > 0 && (
                              <p>
                                <strong>Trainings:</strong>{" "}
                                {activity.setOfTrainings.join(", ")}
                              </p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              );
            })}
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 bg-white rounded-md shadow-sm p-4 min-h-[350px]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">
                Calendar Invites and Reminders
              </h3>
              <button className="text-sm text-primary underline">
                View All
              </button>
            </div>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={[
                    { name: "Mon", XXX1: 40, XXX2: 25 },
                    { name: "Tue", XXX1: 30, XXX2: 20 },
                    { name: "Wed", XXX1: 50, XXX2: 35 },
                    { name: "Thu", XXX1: 20, XXX2: 15 },
                    { name: "Fri", XXX1: 60, XXX2: 45 },
                    { name: "Sat", XXX1: 35, XXX2: 20 },
                    { name: "Sun", XXX1: 45, XXX2: 30 },
                  ]}
                  barGap={6}
                >
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="XXX1" fill="#290C4A" radius={[4, 4, 0, 0]} />
                  <Bar
                    dataKey="XXX2"
                    fill="rgba(221, 70, 61, 0.26)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-md shadow-sm p-4 min-h-[350px] flex flex-col justify-between">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-gray-800">
                Resources & Sparks
              </h3>
              <button className="text-sm text-primary underline">
                View All
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                {resources.map((res, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-sm text-gray-700"
                  >
                    <div className="bg-gray-100 p-2 rounded-full text-lg text-red-500">
                      {res.icon}
                    </div>
                    {res.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
