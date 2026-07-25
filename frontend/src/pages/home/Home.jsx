import { useNavigate } from "react-router-dom";
import Button from "../../component/Button/Button";
import Card from "../../component/Card/Card";


export default function Home() {

    const navigate = useNavigate()
    function HandleAdmin() {
        navigate("/admin/Login")

    }
    function HandleStudent() {
        navigate("/student/Login")
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-indigo-950 via-blue-900 to-cyan-800">

            {/* Background Blur Effects */}
            <div className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl"></div>
            <div className="absolute bottom-10 right-10 h-80 w-80 rounded-full bg-purple-500/20 blur-3xl"></div>

            {/* Navbar */}
            <nav className="relative z-10 flex items-center justify-between px-8 py-6">
                <div className="flex items-center gap-3">

                    <h1 className="text-3xl font-bold text-white">
                        Exam<span className="text-cyan-400">Sphere</span>
                    </h1>
                </div>

                <Button
                    css={"rounded-lg border border-cyan-400 px-5 py-2 text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-900"}
                    HandleClick={() => navigate("/about")
                    }>
                    About
                </Button>
            </nav>

            {/* Hero */}
            <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl items-center px-8">

                {/* Left Side */}
                <div className="w-full lg:w-1/2">
                    <span className="rounded-full bg-cyan-500/20 px-4 py-2 text-sm font-semibold text-cyan-300">
                        Online Examination Platform
                    </span>

                    <h2 className="mt-6 text-5xl font-extrabold leading-tight text-white lg:text-6xl">
                        Smart Exams.
                        <br />
                        Better Learning.
                    </h2>

                    <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
                        Conduct secure online examinations, manage question banks,
                        evaluate students automatically, and analyze results through a
                        powerful admin dashboard.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-5">


                        <Button css={"flex items-center gap-2 rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-slate-900 shadow-xl transition duration-300 hover:scale-105 hover:bg-cyan-300"}
                            handleClick={HandleAdmin}>
                            Admin Portal</Button>

                        <Button
                            handleClick={HandleStudent}
                            css={"flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-md transition duration-300 hover:scale-105 hover:bg-white/20"}
                        >

                            Student Portal
                        </Button>

                    </div>
                </div>

                {/* Right Side cards */}
                <div className="hidden w-1/2 justify-center lg:flex">
                    <div className="grid grid-cols-2 gap-6">
                        <Card

                            title={"Online Tests"}
                            dep={"Create and conduct secure timed examinations."}
                            icon={"📝"}
                            css={"rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"}
                        />
                        <Card
                            title={"Instant Results"}
                            dep={"Automatic evaluation with performance analytics."}
                            icon={"📊"}
                            css={"mt-12 rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"}
                        />
                        <Card
                            title={"Secure Access"}
                            dep={"Role-based authentication for Admin and Students."}
                            icon={"🔒"}
                            css={"rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"}
                        />
                        <Card
                            title={"Performance"}
                            dep={"Detailed reports and progress tracking."}
                            icon={"🎯"}
                            css={"mt-12 rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl"}
                        />

                    </div>

                </div>

            </div>
        </div >
    );
}