import { createBrowserRouter, RouterProvider } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import About from "./components/About/About";
import Home from "./components/Home/Home";
import Contact from "./components/Contact/Contact";
import FruitsAndVeggies from "./components/FruitsAndVeggies/FruitsAndVeggies";
import DairyAndEggs from "./components/DairyAndEggs/DairyAndEggs";
import MeatAndSeafood from "./components/MeatAndSeafood/MeatAndSeafood";
import FruitsProduct from "./components/Home/Products/FruitsProduct";
import VegetablesProduct from "./components/Home/Products/VegetablesProduct";
import DairyProducts from "./components/Home/Products/DairyProducts";
import SeaFoodProducts from "./components/Home/Products/SeaFoodProducts";
import AllProduct from "./components/Home/Products/AllProduct";

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        children: [
          { index: true, element: <AllProduct /> },
          {
            path: "products/All",
            element: <AllProduct />,
          },
          {
            path: "products/Fruits",
            element: <FruitsProduct />,
          },
          {
            path: "products/Vegetables",
            element: <VegetablesProduct />,
          },
          {
            path: "products/Dairy",
            element: <DairyProducts />,
          },
          {
            path: "products/SeaFood",
            element: <SeaFoodProducts />,
          },
        ],
      },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
      {
        path: "/fruits-and-veggies",
        element: <FruitsAndVeggies />,
      },
      {
        path: "/dairy-and-eggs",
        element: <DairyAndEggs />,
      },
      {
        path: "/meat-and-seafood",
        element: <MeatAndSeafood />,
      },
    ],
  },
]);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
