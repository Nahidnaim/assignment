import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "../layout/MainLayout"
import Dashboard from "../pages/Dashboard"
import Products from "../pages/Products"
import Users from "../pages/Users"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "users",
        element: <Users />,
      },
      {
        path: "products",
        element: <Products />,
      },
    ],
  },
])

export const AppRouter = () => {
  return <RouterProvider router={router} />
}
