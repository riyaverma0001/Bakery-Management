import { useState } from "react";
import { useLoginAdminMutation } from "../../app/ApiSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export const AdminLogin = () => {
    const [LoginAdmin, {isLoading, error}] = useLoginAdminMutation()
const navigate= useNavigate()
    const [admin, setAdmin] = useState({
        email: '',
        password: ''
    })

    const handleChange = (e) => {
        const {name, value} = e.target
        setAdmin((prev) => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        try {
            const result = await LoginAdmin(admin).unwrap()
            console.log("login successfull", result)
            toast.success('Login Successful')
            localStorage.setItem("adminToken", result.token);
            navigate('/api/adminDashboard')
        }
        catch(err) {
            console.log("err", err)
            toast.error('Login Failed')
        }
    }

    if (isLoading) {
        return <p className="text-center py-4">Loading Login Form...</p>;
      }
    
      if (error) {
       console.log("errror",error)
        return (
          <p className="text-center py-4 text-red-500">Failed to load Login Form</p>
        );
      }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 relative">
      {/* Overlay */}
      <div className="absolute inset-0 bg-pink-100/60 backdrop-blur-sm"></div>

      {/* Login Box */}
      <div className="relative z-10 bg-white w-80 md:w-96 p-10 rounded-2xl shadow-lg border-t-8 border-pink-400 animate-fadeIn text-center">
        {/* Title */}
        <h2 className="mb-6 text-2xl md:text-3xl font-semibold text-pink-500 font-[Sansita_Swashed]">
          Welcome Back Admin
        </h2>

        {/* Flash Messages Example */}
        {/* <div className="mb-4 px-4 py-2 rounded-lg text-sm font-medium text-center bg-pink-100 text-pink-600 border border-pink-300">
          Error Message
        </div>
        <div className="mb-4 px-4 py-2 rounded-lg text-sm font-medium text-center bg-green-100 text-green-600 border border-green-300">
          Success Message
        </div> */}

        <form onSubmit={handleSubmit}>
          {/* Email */}
          <div className="text-left mb-5">
            <label
              htmlFor="email"
              className="block text-sm mb-2 text-gray-600"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 shadow-sm"
            />
          </div>

          {/* Password */}
          <div className="text-left mb-5">
            <label
              htmlFor="password"
              className="block text-sm mb-2 text-gray-600"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 shadow-sm"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-medium text-base shadow-md transform transition hover:-translate-y-1 bg-gradient-to-r from-pink-400 via-sky-300 to-blue-600 hover:from-pink-500 hover:via-sky-400 hover:to-blue-700"
          >
            Login
          </button>

          {/* Extra Links */}
          <div className="mt-4 text-sm">
            <p>
              Don&apos;t have an account?{" "}
              <a
                href="/api/admin/signup"
                className="text-pink-500 font-medium hover:underline"
              >
                Sign Up
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};