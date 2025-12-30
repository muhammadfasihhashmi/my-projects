import { NavLink, useLocation } from "react-router-dom";

function ProductSectionTab() {
  const location = useLocation();
  const isHome = location.pathname === "/";

  const categories = [
    { name: "All", path: "/products/All" },
    { name: "Fruits", path: "/products/Fruits" },
    { name: "Vegetables", path: "/products/Vegetables" },
    { name: "Dairy", path: "/products/Dairy" },
    { name: "SeaFood", path: "/products/SeaFood" },
  ];

  return (
    <div className="max-w-[1400px] mx-auto px-10 mt-10">
      <h2 className="text-3xl md:text-5xl font-bold text-center mt-20">
        <span className="text-orange-500">Our</span> Products
      </h2>
      <div className="hidden md:block border-2 border-orange-500 mt-5 w-24 mx-auto"></div>

      <div className="flex flex-col md:flex-row justify-center mt-8 gap-5">
        {categories.map(({ name, path }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `py-2 px-5 font-semibold text-white rounded-xl ${
                isActive || (name === "All" && isHome)
                  ? "bg-orange-500"
                  : "bg-gray-300"
              }`
            }
          >
            {name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default ProductSectionTab;
