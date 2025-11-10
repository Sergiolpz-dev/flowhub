import { RouterProvider } from "react-router"
import { AppRouter } from "./router/app.routes"


export const FlowHubApp = () => {
    return (
        <RouterProvider router={AppRouter} />
    )
}
