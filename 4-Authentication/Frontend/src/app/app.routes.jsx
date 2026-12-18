import Home from "../modules/auth/pages/Home";
import Profile from "../modules/auth/pages/Profile";
import Register from "../modules/auth/pages/Register";
import { createBrowserRouter } from "react-router"

const router = createBrowserRouter([
    {
        path: "/",
        element: <Home />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/profile",
        element: <Profile />
    }
])

export default router