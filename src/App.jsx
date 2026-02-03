import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Layout from "./Components/Layout";
import Home from "./Components/Home";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Login from "./Components/Login";
import Services from "./Components/Service";
import ProtectRoute from "./Components/protectRoute";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "",
          element: (
            <ProtectRoute>
              <Home />
            </ProtectRoute>
          ),
        },
        {
          path: "/about",
          element: (
            <ProtectRoute>
              <About />
            </ProtectRoute>
          ),
        },
        {
          path: "/contact",
          element: (
            <ProtectRoute>
              <Contact />
            </ProtectRoute>
          ),
        },
        { path: "/login", element: <Login /> },
        {
          path: "/service",
          element: (
            <ProtectRoute>
              <Services />{" "}
            </ProtectRoute>
          ),
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
