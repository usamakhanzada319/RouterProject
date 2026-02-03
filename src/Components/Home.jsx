import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-12 md:mb-0">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
              Welcome to Our <span className="text-blue-600">Platform</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              A complete solution for all your needs. Built with modern React
              and Tailwind CSS for the best user experience.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/about"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Learn More
              </Link>
              <Link
                to="/contact"
                className="bg-white text-blue-600 border border-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-1">
              <div className="bg-white rounded-xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((item) => (
                    <div
                      key={item}
                      className="bg-gray-100 h-32 rounded-lg flex items-center justify-center"
                    >
                      <span className="text-gray-500">Feature {item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Easy to Use", desc: "Simple and intuitive interface" },
              { title: "Fast Performance", desc: "Optimized for speed" },
              { title: "Secure", desc: "Top-notch security features" },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-blue-600 font-bold">{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
