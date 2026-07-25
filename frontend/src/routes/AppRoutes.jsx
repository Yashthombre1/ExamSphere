import { createBrowserRouter } from "react-router-dom";

import Home from "../pages/home/Home";
import AdminSignup from "../pages/AdminSignup";
import Login from "../pages/login/Login";
import AdminLayout from "../layouts/AdminLayout/AdminLayout";
import StudentLayout from "../layouts/StudentLayout/StudentLayout";



const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />,
    },

    {
        path: "/admin",
        element: <AdminLayout />,
        children: [
            {
                path: "signup",
                element: <AdminSignup />,
            },
            {
                path: "login",
                element: <Login role="Admin" />,
            },
            // {
            //     path: "dashboard",
            //     element: <AdminDashboard />,
            // }
        ]
    },
    {
        path: "/student",
        element: <StudentLayout />,
        children:[
            {
                path: "signup",
                element: <AdminSignup />,
            },
            {
                path: "login",
                element: <Login role="student" />,
            },
        ]

    }
]);

export default router;