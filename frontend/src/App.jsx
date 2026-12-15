import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LazyMotion, domAnimation, MotionConfig } from "motion/react";

import LandingPage from "./pages/LandingPage.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import LinkAnalyticsPage from "./pages/LinkAnalyticsPage.jsx";

import PublicLayout from "./layouts/PublicLayout.jsx";
import DashboardLayout from "./layouts/DashboardLayout.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";

import ProtectedRoute from "./components/ProtectedRoute.jsx";
import DemoPage from "./pages/DemoPage.jsx";

function App() {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">

                <BrowserRouter>
                    <Routes>

                        {/* Public Routes */}
                        <Route element={<PublicLayout />}>

                            <Route path="/" element={<LandingPage />} />
                            <Route path="/about" element={<AboutPage />} />

                        </Route>


                        {/* Authentication Routes */}
                        <Route element={<AuthLayout />}>

                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />

                        </Route>

                        <Route element={<PublicLayout />}>

                            <Route path="/" element={<LandingPage />} />

                            <Route path="/about" element={<AboutPage />} />

                            <Route
                                path="/demo/this-is-an-unnecessarily-long-url-that-nobody-would-ever-want-to-remember"
                                element={<DemoPage />}
                            />

                        </Route>


                        {/* Protected Dashboard Routes */}
                        <Route element={<ProtectedRoute />}>

                            <Route element={<DashboardLayout />}>

                                <Route
                                    path="/dashboard"
                                    element={<DashboardPage />}
                                />

                                <Route
                                    path="/dashboard/analytics/:shortUrl"
                                    element={<LinkAnalyticsPage />}
                                />

                            </Route>

                        </Route>

                    </Routes>
                </BrowserRouter>

            </MotionConfig>
        </LazyMotion>
    );
}

export default App;