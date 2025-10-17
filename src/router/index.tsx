
import FontLayout from "@/components/Layout/FontLayout";
import HomePage from "@/pages/home";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([
    {
        path: "/",
        Component: FontLayout,
        children: [
            {
                index: true,
                Component: HomePage,
            }
        ]
    }
])

export default router;