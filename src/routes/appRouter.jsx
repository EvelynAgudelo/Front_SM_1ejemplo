import Dashboard from "../pages/Dashboard";
import Login from "../pages/Login";
import Services from "../pages/Services";
import App from '../App'

export let router = [
    {
        path: "/login",
        element: <Login/>
    },
    {
        path: "/dashboard",
        element: <Dashboard/>
    },
    {
        path: "/services",
        element: <Services/>
    },
    {
        path: "/",
        element: <App/>
    }
]