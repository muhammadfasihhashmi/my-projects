import { createBrowserRouter, RouterProvider } from "react-router-dom";

import About from "./components/About/About";
import Home from "./components/Home/Home";

import AppLayout from "./AppLayout";
import Contact from "./components/Contact/Contact";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      { path: "/about", element: <About /> },
      {
        path: "/contact",
        element: <Contact />,
      },
    ],
  },
]);
function App() {
  return (
    <>
      <RouterProvider router={router}> </RouterProvider>
    </>
  );
}

export default App;
