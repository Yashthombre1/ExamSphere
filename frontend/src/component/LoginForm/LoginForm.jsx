import { useState } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import Button from "../Button/Button";

function LoginForm({ role }) {
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        setLoading(true)
        console.log(data);

        // Backend Login API Here
    };
    return (
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">

            {/* Admin Name */}
            <div>
                <label className="block text-white mb-2">
                    {`${role} Email`}
                </label>

                <input
                    type="email"
                    placeholder={`Enter ${role} Email`}
                    {...register("email", {
                        required: "Email is required",
                        pattern: {
                            value: /^\S+@\S+$/i,
                            message: "Invalid email"
                        }
                    })}
                    className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />

                {errors.adminName && (
                    <p className="text-red-400 text-sm mt-1">
                        {errors.adminEmail.message}
                    </p>
                )}
            </div>

            {/* Password */}
            <div>
                <label className="block text-white mb-2">
                    Password
                </label>

                <div className="relative">

                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter Password"
                        {...register("password", {
                            required: "Password is required",
                            pattern: {
                                value:
                                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&^#()_+\-=\[\]{};':"\\|,.<>\/~`])[A-Za-z\d@$!%*?&^#()_+\-=\[\]{};':"\\|,.<>\/~`]{8,}$/,
                                message:
                                    "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.",
                            },
                        })}
                        className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 border border-white/20 focus:outline-none focus:ring-2 focus:ring-cyan-400"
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


            <Button
                type="submit"
                disabled={loading}
                css={"w-full py-3 rounded-xl bg-cyan-400 text-slate-900 font-bold"}
            >
                {loading ? "Logging in..." : "Login"}
            </Button>
            {/* Divider */}
            <div className="flex items-center">
                <div className="flex-1 border-t border-gray-400"></div>

                <span className="mx-3 text-gray-300 text-sm">
                    OR
                </span>

                <div className="flex-1 border-t border-gray-400"></div>
            </div>

            {/* Signup */}
            <Link
                to={role === "Admin" ? "/admin/signup" : "/student/signup"}
            >
                <button
                    type="button"
                    className="w-full py-3 rounded-xl border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-slate-900 transition duration-300"
                >
                    Create New {role} Account
                </button>
            </Link>

        </form>
    )
}

export default LoginForm
