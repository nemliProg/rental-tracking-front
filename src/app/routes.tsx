import { createBrowserRouter } from "react-router";
import MainLayout from "../common/layouts/MainLayout";
import DashboardLayout from "../common/layouts/DashboardLayout";
import CustomersPage from "../pages/CustomersPage";
import DashboardPage from "../pages/DashboardPage";
import RentalPage from "../pages/RentalPage";
import ProductsPage from "../pages/ProductsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
            action: () => {
              debugger;
            },
          },
          {
            path: "/dashboard/customers",
            element: <CustomersPage />,
          },
          {
            path: "/dashboard/rental",
            element: <RentalPage />,
          },
          {
            path: "/dashboard/products",
            element: <ProductsPage />,
          },
        ],
      },
    ],
  },
]);

export default router;
