"use client"
import React from "react";
import { FaEnvelope, FaChevronDown, FaCheck } from "react-icons/fa"; 
import { useState } from "react"

const ContactUs = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    phone: "",
    companyName: "",
    jobTitle: "",
    companyHeadcount: "",
    subject: "",
    message: "",
    agreeToComms: false,
    interestedInPartnership: false,
  })

  const [dropdowns, setDropdowns] = useState({
    headcount: false,
    subject: false,
  })
  const [isSubmitted, setIsSubmitted] = useState(false);

  const headcountOptions = [
    "1-10 employees",
    "11-50 employees",
    "51-200 employees",
    "201-1000 employees",
    "1000+ employees",
  ]

  const subjectOptions = [
    "Request A Demo",
    "Talk To Sales",
    "Support/Technical Issues",
    "Partnership Opportunity",
    "Media/PR Request",
    "Other",
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleDropdownSelect = (field: "companyHeadcount" | "subject", value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setDropdowns((prev) => ({ ...prev, [field === "companyHeadcount" ? "headcount" : "subject"]: false }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)

     setIsSubmitted(true);
    setFormData({
      fullName: "",
      workEmail: "",
      phone: "",
      companyName: "",
      jobTitle: "",
      companyHeadcount: "",
      subject: "",
      message: "",
      agreeToComms: false,
      interestedInPartnership: false,
    });

    // Hide success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  
  return (
    <div className="min-h-screen flex flex-col bg-primary text-[#FCFCFC]">
      {isSubmitted && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-green-500 text-white px-6 py-3 rounded-md shadow-lg flex items-center gap-2 animate-fade-in">
            <FaCheck className="text-white" />
            <span>Thank you for contacting us! We'll get back to you soon.</span>
          </div>
        </div>
      )}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mt-6 sm:mt-8 text-center mb-10">
        Contact Us
      </h1>
      <div className="flex flex-col lg:flex-row flex-grow">
        {/* Left Section - Contact Info */}

        <div className="bg-primary text-white p-8 flex flex-col w-full lg:w-80">
          <div className="flex-grow">
            <h2 className="text-2xl font-bold mb-6">Write to Us</h2>
            <p className="text-gray-200 mb-4">Have a question or want to learn more?</p>
            <p className="text-gray-200 mb-8">Fill out the form and we'll get back to you within 24 hours.</p>
          </div>

          <div className="mt-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white text-[#4A1D5A] p-2 rounded-full">
                <FaEnvelope size={16} />
              </div>
              <span className="text-sm">Prefer to email us instead?</span>
            </div>
            <p className="text-sm text-gray-300">contact@mentormatches.ai</p>
          </div>
        </div>
      
        {/* Right Section - Contact Form */}
      
        <div className="flex flex-col lg:flex-row flex-grow bg-white text-black">
          <div className="flex-1 p-8 bg-white flex items-start justify-center">
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-2xl">
              <form onSubmit={handleSubmit}>
                {/* Your Information Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Your Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Full Name *"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        name="workEmail"
                        placeholder="Work Email *"
                        value={formData.workEmail}
                        onChange={handleInputChange}
                        className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Company Information Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Company Information</h3>
                  <div className="space-y-4">
                    <input
                      type="text"
                      name="companyName"
                      placeholder="Company Name"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent"
                    />
                    <input
                      type="text"
                      name="jobTitle"
                      placeholder="Job Title"
                      value={formData.jobTitle}
                      onChange={handleInputChange}
                      className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent"
                    />

                    {/* Company Headcount Dropdown */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setDropdowns((prev) => ({ ...prev, headcount: !prev.headcount }))}
                        className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent text-left flex items-center justify-between bg-white"
                      >
                        <span className={formData.companyHeadcount ? "text-gray-900" : "text-gray-500"}>
                          {formData.companyHeadcount || "Company Headcount"}
                        </span>
                        <FaChevronDown className={`transition-transform ${dropdowns.headcount ? "rotate-180" : ""}`} />
                      </button>
                      {dropdowns.headcount && (
                        <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-10 mt-1">
                          {headcountOptions.map((option) => (
                            <button
                              key={option}
                              type="button"
                              onClick={() => handleDropdownSelect("companyHeadcount", option)}
                              className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                            >
                              {option}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Message Section */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold mb-4 text-gray-800">Message</h3>

                  {/* Subject Dropdown */}
                  <div className="relative mb-4">
                    <button
                      type="button"
                      onClick={() => setDropdowns((prev) => ({ ...prev, subject: !prev.subject }))}
                      className="w-full h-12 px-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent text-left flex items-center justify-between bg-white"
                    >
                      <span className={formData.subject ? "text-gray-900" : "text-gray-500"}>
                        {formData.subject || "Subject"}
                      </span>
                      <FaChevronDown className={`transition-transform ${dropdowns.subject ? "rotate-180" : ""}`} />
                    </button>
                    {dropdowns.subject && (
                      <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-10 mt-1">
                        {subjectOptions.map((option) => (
                          <button
                            key={option}
                            type="button"
                            onClick={() => handleDropdownSelect("subject", option)}
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <textarea
                    name="message"
                    placeholder="Your message..."
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#4A1D5A] focus:border-transparent resize-none"
                  />
                </div>

                {/* Agreement Checkbox */}
                <div className="mb-8 space-y-3">
                  <label className="flex items-start gap-3 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      name="agreeToComms"
                      checked={formData.agreeToComms}
                      onChange={handleInputChange}
                      className="mt-1 w-4 h-4 text-[#4A1D5A] border-gray-300 rounded focus:ring-[#4A1D5A]"
                    />
                    <span>
                      I agree to receive communications from MentorMatches.
                    </span>
                  </label>
                  <label className="flex items-start gap-3 text-sm text-gray-600">
                    <input
                      type="checkbox"
                      name="interestedInPartnership"
                      checked={formData.interestedInPartnership}
                      onChange={handleInputChange}
                      className="mt-1 w-4 h-4 text-[#4A1D5A] border-gray-300 rounded focus:ring-[#4A1D5A]"
                    />
                    <span>
                      I'm interested in partnership opportunities.
                    </span>
                  </label>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full px-8 py-3 bg-[#E85A4F] text-white font-semibold rounded-md hover:bg-[#D14A3F] transition-colors focus:outline-none focus:ring-2 focus:ring-[#E85A4F] focus:ring-offset-2"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
