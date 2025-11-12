// import { lazy } from "react";
import { FlowhubLayout } from "@/flowhub/layouts/FlowhubLayout";
import { CalendarPage } from "@/flowhub/pages/calendar/CalendarPage";
import { HabitsPage } from "@/flowhub/pages/habits/HabitsPage";
import { TaskPage } from "@/flowhub/pages/tasks/TaskPage";
import { AuthLayout } from "@/auth/layouts/AuthLayout";
import { LoginPage } from "@/auth/pages/LoginPage";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { SignupPage } from "@/auth/pages/SignupPage";
import { HomePage } from "@/flowhub/pages/home/HomePage";
import { SettingsPage } from "@/flowhub/pages/settings/SettingsPage";
import { PrivateRoute } from "@/components/custom/PrivateRoute";
import { PublicRoute } from "@/components/custom/PublicRoute";
// import { SearchPage } from "@/heroes/pages/search/SearchPage";
// const SearchPage = lazy(() => import('@/heroes/pages/search/SearchPage'))

export const AppRouter = createBrowserRouter([

    {
        path: "/",
        element: (
            <PrivateRoute>
                <FlowhubLayout />
            </PrivateRoute>
        ),
        children: [
            {
                index: true,
                element: <HomePage />,
            },
            {
                path: "tareas",
                element: <TaskPage />,
            },
            {
                path: "calendario",
                element: <CalendarPage />,
            },
            {
                path: "habitos",
                element: <HabitsPage />,
            },
            {
                path: "ajustes",
                element: <SettingsPage />,
            },
        ]
    },
    {
        path: "/login",
        element: (
            <PublicRoute>
                <AuthLayout />
            </PublicRoute>
        ),
        children: [
            {
                index: true,
                element: <LoginPage />,
            },
        ]
    },
    {
        path: "/signup",
        element: (
            <PublicRoute>
                <AuthLayout />
            </PublicRoute>
        ),
        children: [
            {
                index: true,
                element: <SignupPage />,
            },
        ]
    },
    {
        path: "*",
        element: <Navigate to="/" replace />,
    },

])