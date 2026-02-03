import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [loginForm, setLoginForm] = useState({ Email: "", Password: "" });
  const navigate = useNavigate();

  const authToken = localStorage.getItem("authToken");
  const parsedToken = authToken ? JSON.parse(authToken) : null; // yaha hamy data json m chayea
  console.log(parsedToken);

  useEffect(() => {
    // user ek dafa log ho jaye to wo home page pr jaye ga  and waps login page pr nahi aasakta jb tk logout na hojaye
    if (parsedToken) {
      navigate("/");
    }
  }, [parsedToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginForm({ ...loginForm, [name]: value });
  };

  //   console.log(loginForm);

  const handelLogin = () => {
    if (!loginForm?.Email || !loginForm.Password) {
      alert("Please enter Email and Password");
      return null;
    }
    localStorage.setItem("authToken", JSON.stringify(loginForm)); // data string m baja h
    navigate("/");
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <div className="space-y-4">
          <input
            name="Email"
            type="text"
            placeholder="Username"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={loginForm?.Email}
          />
          <input
            name="Password"
            type="Password"
            placeholder="Password"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={handleChange}
            value={loginForm.Password}
          />

          <button
            className="w-full bg-blue-500 text-white p-3 rounded-lg hover:bg-blue-600 transition"
            onClick={handelLogin}
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
