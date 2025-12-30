import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Landig from "./pages/Landing/Landig";
import CountrySimsDetail from "./pages/Landing/CountrySimsDetail";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Landig />,
      },
      {
        path: "esim/:countrySlug",
        element: <CountrySimsDetail />,
      },
    ],
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
