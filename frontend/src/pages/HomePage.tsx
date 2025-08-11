// 📁 /frontend/edugenius/src/pages/HomePage.tsx
import React from "react";
import { Link } from "react-router-dom";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-indigo-800 mb-8">
        EduGenius Learning Platform
      </h1>
      <p className="text-lg text-gray-700 mb-12">
        Select a topic to begin your journey:
      </p>
      
      <div className="grid grid-cols-2 gap-6 max-w-md w-full">
        {["HTML", "CSS", "JavaScript", "React"].map((topic) => (
          <Link to={`/topic/${topic.toLowerCase()}`}
            className="bg-blue-500 text-white p-4 rounded-lg hover:bg-blue-600 text-center font-medium transition duration-300"
            key={topic}
          >
            {topic}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HomePage;
