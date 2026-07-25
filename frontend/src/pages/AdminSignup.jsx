import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";

const AdminSignup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const password = watch("password");

  const sendOTP = () => {
    alert("OTP Sent Successfully!");
    // Call Backend API Here
  };

  const onSubmit = (data) => {
    console.log(data);

    // Registration API
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 px-4 py-10">

      {/* Background Blur */}
      <div className="absolute top-10 left-10 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"></div>

      {/* Card */}
      <div className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl shadow-2xl">

        <div className="text-center">
          <div className="text-6xl mb-3">👨‍💼</div>

          <h1 className="text-3xl font-bold text-white">
            Create Admin Account
          </h1>

          <p className="text-gray-300 mt-2">
            Register as a new administrator.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 mt-8"
        >

          {/* Admin Name */}
          <div>
            <label className="text-white block mb-2">
              Admin Name
            </label>

            <input
              type="text"
              placeholder="Enter Admin Name"
              {...register("adminName", {
                required: "Admin Name is required",
              })}
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            {errors.adminName && (
              <p className="text-red-400 text-sm mt-1">
                {errors.adminName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-white block mb-2">
              Email Address
            </label>

            <div className="flex gap-2">

              <input
                type="email"
                placeholder="Enter Email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^\S+@\S+\.\S+$/,
                    message: "Enter a valid email",
                  },
                })}
                className="flex-1 rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <button
                type="button"
                onClick={sendOTP}
                className="rounded-xl bg-cyan-400 px-5 font-semibold text-slate-900 hover:bg-cyan-300 transition"
              >
                Send OTP
              </button>

            </div>

            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* OTP */}
          <div>
            <label className="text-white block mb-2">
              Enter OTP
            </label>

            <input
              type="text"
              placeholder="6-digit OTP"
              {...register("otp", {
                required: "OTP is required",
                pattern: {
                  value: /^\d{6}$/,
                  message: "OTP must be 6 digits",
                },
              })}
              className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
            />

            {errors.otp && (
              <p className="text-red-400 text-sm mt-1">
                {errors.otp.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="text-white block mb-2">
              Password
            </label>

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter Password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-white"
              >
                {showPassword ? "🙈" : "👁️"}
              </button>

            </div>

            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-white block mb-2">
              Confirm Password
            </label>

            <div className="relative">

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                {...register("confirmPassword", {
                  required: "Confirm Password is required",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
                className="w-full rounded-xl bg-white/20 px-4 py-3 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              />

              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-4 top-3 text-white"
              >
                {showConfirm ? "🙈" : "👁️"}
              </button>

            </div>

            {errors.confirmPassword && (
              <p className="text-red-400 text-sm mt-1">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-cyan-400 py-3 font-bold text-slate-900 transition hover:bg-cyan-300"
          >
            Create Account
          </button>

          {/* Login Link */}
          <p className="text-center text-gray-300">
            Already have an account?

            <Link
              to="/Admin/Login"
              className="ml-2 font-semibold text-cyan-400 hover:underline"
            >
              Login
            </Link>
          </p>

        </form>

      </div>
    </div>
  );
};

export default AdminSignup;