import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import Services from "../pages/Services";
import Login from "../pages/Login";
import AuthLayout from "../layouts/AuthLayout";
import SignUp from "../pages/SignUp";
import ServiceDetails from "../pages/ServiceDetails";
import PrivateRoute from "../provider/PrivateRoute";
import ForgotPassword from "../pages/ForgotPassword";
import MyProfile from "../pages/MyProfile";
import Loading from "../pages/Loading";

const router = createBrowserRouter(
    [
        {
            path: '/',
            element: <HomeLayout></HomeLayout>,
            children: [
                {
                    path: "",
                    element: <Home></Home>,
                    loader: () => fetch("/petDetails.json"),
                    hydrateFallbackElement: <Loading></Loading>
                },
                {
                    path: '/services',
                    element: <Services></Services>
                },
                {
                    path: '/profile',
                    element: <PrivateRoute><MyProfile /></PrivateRoute>
                }
            ]
        },
        {
            path: '/auth',
            element: <AuthLayout></AuthLayout>,
            children: [
                {
                    path: '/auth/login',
                    element: <Login></Login>
                },
                {
                    path: '/auth/forgot-password',
                    element: <ForgotPassword></ForgotPassword>
                },
                {
                    path: '/auth/signup',
                    element: <SignUp></SignUp>
                },
            ]
        },
        {
            path: '/service/:serviceId',
            element: <PrivateRoute>
                <ServiceDetails></ServiceDetails>
            </PrivateRoute>,
            loader: () => fetch("/petDetails.json"),
            hydrateFallbackElement: <Loading></Loading>
        },
        {
            path: '/*',
            element: <h2>Error404</h2>
        },
    ]
)

export default router;