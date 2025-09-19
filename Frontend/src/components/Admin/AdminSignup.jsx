import { useState } from "react";
import { useSignupAdminMutation } from "../../app/ApiSlice";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";   

export const AdminSignup = () => {
  const [admin, setAdmin] = useState({
    name: "",
    email: "",
    password: "",
    role: "admin",
    confirmPassword: "",
  });

  const [SignupAdmin, { isLoading }] = useSignupAdminMutation();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setAdmin({
      ...admin,
      [name]: value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // ✅ check confirm password first
    if (admin.password !== admin.confirmPassword) {
      toast.error("Passwords do not match ❌");
      return;
    }

    try {
      const result = await SignupAdmin(admin).unwrap();
      console.log("signup successful", result);

      toast.success("Account created successfully ");

      navigate("/api/admin/login");
    } catch (err) {
      console.log("signup error", err);
      toast.error(err?.data?.message || "Signup failed. Please try again.");
    }
  };

  if (isLoading) {
    return <p className="text-center py-4">Loading Signup Form...</p>;
  }

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100 relative font-sans">
      {/* Overlay */}
      <div className="absolute inset-0 bg-pink-100/60 backdrop-blur-sm"></div>

      {/* Signup Container */}
      <div className="relative z-10 bg-white w-80 md:w-96 p-10 rounded-2xl shadow-lg border-t-8 border-pink-400 animate-fadeIn text-center">
        {/* Title */}
        <h2 className="mb-6 text-2xl md:text-3xl font-semibold text-pink-500 font-['Sansita_Swashed']">
          Create Account Admin
        </h2>

        <form 
        onSubmit={handleSubmit}
        >
          {/* Name */}
          <div className="text-left mb-5">
            <label htmlFor="name" className="block text-sm mb-2 text-gray-600">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Enter your name"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 shadow-sm"
            />
          </div>

          {/* Email */}
          <div className="text-left mb-5">
            <label htmlFor="email" className="block text-sm mb-2 text-gray-600">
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
              placeholder="Create a password"
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-pink-300 shadow-sm"
            />
          </div>

          {/* Confirm Password */}
          <div className="text-left mb-5">
            <label
              htmlFor="confirm-password"
              className="block text-sm mb-2 text-gray-600"
            >
              Confirm Password
            </label>
            <input
              type="password"
              id="confirm-password"
              name="confirmPassword"
              placeholder="Re-enter your password"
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
            Sign Up
          </button>

          {/* Extra Links */}
          <div className="mt-4 text-sm font-medium">
            <p>
              Already have an account?{" "}
              <a
                href="/api/admin/login"
                className="text-pink-500 font-semibold hover:underline"
              >
                Login
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
