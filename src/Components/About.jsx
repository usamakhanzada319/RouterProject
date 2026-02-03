import React from "react";

function About() {
  const team = [
    {
      name: "Ali Khan",
      role: "Founder & CEO",
      img: "https://i.pravatar.cc/150?img=1",
    },
    {
      name: "Sara Ahmed",
      role: "Lead Developer",
      img: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Usama",
      role: "UI/UX Designer",
      img: "https://i.pravatar.cc/150?img=8",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About Us</h1>
          <p className="text-xl max-w-3xl mx-auto">
            We are a passionate team building amazing web applications with
            modern technologies.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Founded in 2024, we started with a simple mission: to create
              beautiful, functional web applications that make people's lives
              easier.
            </p>
            <p>
              Our team of developers, designers, and strategists work together
              to deliver exceptional digital experiences. We believe in the
              power of technology to solve real-world problems.
            </p>
            <p>
              Today, we serve clients worldwide and continue to innovate with
              cutting-edge technologies like React, Node.js, and modern CSS
              frameworks.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              <div className="h-48 bg-gradient-to-r from-blue-400 to-blue-300"></div>
              <div className="p-6 text-center">
                <div className="w-24 h-24 rounded-full border-4 border-white mx-auto -mt-12 bg-white">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-bold mt-4">{member.name}</h3>
                <p className="text-blue-600 font-medium">{member.role}</p>
                <p className="text-gray-600 mt-2">
                  Passionate about creating amazing user experiences.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "50+", label: "Projects" },
            { number: "100%", label: "Satisfaction" },
            { number: "24/7", label: "Support" },
            { number: "3+", label: "Years Experience" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow text-center"
            >
              <div className="text-3xl font-bold text-blue-600">
                {stat.number}
              </div>
              <div className="text-gray-600 mt-2">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default About;
