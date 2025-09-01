import React from "react";
import { FaStar } from "react-icons/fa"; // for star icons

const Demo = () => {
  return (
    <div className="min-h-screen bg-primary text-[#FCFCFC] flex flex-col">
      <div className="flex-grow flex items-center justify-center px-4">
        <div className="max-w-4xl w-full bg-white text-black rounded-lg shadow-lg p-8 flex flex-col md:flex-row items-stretch">
          {/* Left Side - Form */}
          <div className="w-full md:w-1/2 p-4">
            <h2 className="text-2xl font-semibold text-[#6F5B84] mb-4">
              Schedule a Demo
            </h2>

            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Your Full Name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Your Phone Number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Company Name
                </label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-md"
                  placeholder="Your Company Name"
                />
              </div>

              <button className="w-full bg-button text-white py-2 rounded-md mt-4 hover:border-2 hover:scale-105 hover:shadow-lg transition-all duration-30">
                Submit
              </button>
            </form>
          </div>

          {/* Right Side - Card with Info */}
          <div className="w-full md:w-1/2 p-4 flex flex-col justify-center items-center text-center bg-[#f3f3f3] rounded-md mt-8 md:mt-0 md:ml-4">
            <p className="text-lg text-gray-800 font-semibold">
              A lot of professionals and companies have chosen Mentor-Matches to
              reach success.
            </p>
            <p className="mt-2 text-gray-600">
              Our platform connects you with the right mentors and resources
              tailored to your specific needs. Join our community of satisfied
              users who have transformed their personal and business journeys!
            </p>

            {/* Stars */}
            <div className="flex justify-center items-center mt-4 text-yellow-400">
              {[...Array(5)].map((_, index) => (
                <FaStar key={index} className="text-2xl" />
              ))}
            </div>

            <p className="mt-2 text-gray-600 text-sm">
              Rated 5/5 by our clients!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;
