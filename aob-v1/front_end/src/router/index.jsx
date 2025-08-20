import {createBrowserRouter, Router} from "react-router-dom";
import home from "../pages/Home.jsx";
import Home from "../pages/Home.jsx";
import Login from "../pages/login.jsx";
import Users from "../pages/users.jsx";
import Signup from "../pages/signup.jsx";
import Notfound from "../pages/Notfound.jsx";
import Layout from "../layout/Layout.jsx";

export const router =createBrowserRouter([

    {element:<Layout/>,
    children:[,{
        path: "/",
        element:<Home />,},{
        path: "/login",
        element:<Login />,},{
        path: "/users",
        element:<Users />,},{
        path: "/signup",
        element:<Signup />,



    },{
        path: "*",
        element:<Notfound />,}]}]);
