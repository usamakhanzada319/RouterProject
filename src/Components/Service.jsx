import React from "react";
import Contact from "./Contact";
import { useNavigate } from "react-router-dom";

function Services() {
  const navigate = useNavigate();
  function handleContact() {
    navigate("/contact");
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-8 text-center">Our Services</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border rounded-lg p-6 shadow">
          <div className="text-4xl mb-4">💻</div>
          <h3 className="text-xl font-bold mb-2">Web Development</h3>
          <p className="text-gray-600">
            We build modern websites using React and Tailwind CSS.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-xl font-bold mb-2">Mobile Apps</h3>
          <p className="text-gray-600">
            Create mobile apps for iOS and Android platforms.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <div className="text-4xl mb-4">🎨</div>
          <h3 className="text-xl font-bold mb-2">UI/UX Design</h3>
          <p className="text-gray-600">
            Design beautiful and user-friendly interfaces.
          </p>
        </div>

        <div className="border rounded-lg p-6 shadow">
          <div className="text-4xl mb-4">🔧</div>
          <h3 className="text-xl font-bold mb-2">Support</h3>
          <p className="text-gray-600">
            24/7 technical support and maintenance.
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <button
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          onClick={handleContact}
        >
          Contact Us for Services
        </button>
      </div>
    </div>
  );
}

export default Services;
