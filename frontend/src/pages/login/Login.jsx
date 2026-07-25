import LoginForm from "../../component/LoginForm/LoginForm";
const Login = ({ role }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex justify-center items-center px-4">

            {/* Background Circles */}
            <div className="absolute w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl top-10 left-10"></div>
            <div className="absolute w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl bottom-10 right-10"></div>

            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl w-full max-w-md p-8">

                <div className="text-center">

                    <h1 className="text-6xl mb-3">
                        {role === "Admin" ? "👨‍💼" : "👨‍🎓"}
                    </h1>
                    <p className="text-gray-300 mt-2">
                        {
                            role === "Admin"
                                ? "Login to manage examinations and students."
                                : "Login to attempt exams and view your performance."
                        }
                    </p>
                </div>

                <LoginForm role={role} />

            </div>
        </div>
    );
};

export default Login;