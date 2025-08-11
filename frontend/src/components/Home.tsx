// src/pages/HomePage.tsx
import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const topics = [
    { name: "HTML", icon: "📄" },
    { name: "CSS", icon: "🎨" },
    { name: "JavaScript", icon: "⚡" },
    { name: "React", icon: "⚛" },
    { name: "Node.js", icon: "🌐" },
    { name: "TypeScript", icon: "📝" },
  ];

  const features = [
    {
      icon: "🔍",
      title: "Find & Fix Bugs",
      description: "Practice identifying and solving real coding problems to sharpen your debugging skills."
    },
    {
      icon: "📊",
      title: "Track Progress",
      description: "Monitor your learning journey with detailed statistics and achievement badges."
    },
    {
      icon: "🏆",
      title: "Compete & Learn",
      description: "Challenge yourself on our leaderboard and learn from the community."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-900 text-white">
      {/* Header/Navigation */}
      <header className="container mx-auto px-4 py-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="bg-white text-indigo-700 font-bold text-xl w-10 h-10 rounded-full flex items-center justify-center">
            EG
          </div>
          <h1 className="text-xl font-bold">EduGenius</h1>
        </div>
        
        <nav className="flex space-x-6">
          <Link to="/" className="hover:text-purple-300 transition-colors">Home</Link>
          <Link to="/profile" className="hover:text-purple-300 transition-colors">Profile</Link>
          <Link to="/admin" className="hover:text-purple-300 transition-colors">Admin</Link>
          <div className="flex space-x-4">
            <Link to="/login" className="px-4 py-1 rounded-md hover:bg-white/10 transition-colors">
              Log In
            </Link>
            <Link to="/signup" className="bg-white text-indigo-700 px-4 py-1 rounded-md font-medium hover:bg-indigo-100 transition-colors">
              Sign Up
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Master Web Development
          </h1>
          <h2 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
            Through Debugging
          </h2>
          
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Practice fixing real-world bugs to become a better developer. 
            Our interactive platform makes learning fun and effective.
          </p>
        </motion.div>
        
        <div className="w-full max-w-4xl bg-gradient-to-r from-purple-700/50 to-indigo-800/50 rounded-2xl p-8 backdrop-blur-md border border-purple-500/30">
          <h2 className="text-2xl font-bold mb-8">
            Select a topic to begin your journey:
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <motion.div
                key={topic.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Link
                  to={`/topic/${topic.name.toLowerCase()}`}
                  className="block bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 h-full flex flex-col items-center justify-center border border-white/20"
                >
                  <span className="text-4xl mb-3">{topic.icon}</span>
                  <span className="text-xl font-medium">{topic.name}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-indigo-800/30 backdrop-blur-sm p-6 rounded-xl border border-indigo-700/50"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-300">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-indigo-800 py-8 mt-10">
        <div className="container mx-auto px-4 text-center text-gray-400">
          <p>© {new Date().getFullYear()} EduGenius Learning Platform. All rights reserved.</p>
          <p className="mt-2">Debug your way to mastery.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;