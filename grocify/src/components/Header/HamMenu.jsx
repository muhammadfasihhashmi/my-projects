import { Search } from "lucide-react";
import { NavLink } from "react-router-dom";

function HamMenu() {
  return (
    <div className="md:hidden fixed top-[12vh] left-1/2 -translate-x-1/2 bg-transparent backdrop-blur-xl p-5 rounded-2xl flex flex-col justify-center items-center gap-3 z-50">
      <ul className="flex flex-col gap-2 font-semibold text-center">
        <li>
          <NavLink
            to={"/"}
            className={({ isActive }) => `${isActive ? "text-orange-500" : ""}`}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/about"}
            className={({ isActive }) => `${isActive ? "text-orange-500" : ""}`}
          >
            About Us
          </NavLink>
        </li>
        <li>
          <NavLink
            to={"/contact"}
            className={({ isActive }) => `${isActive ? "text-orange-500" : ""}`}
          >
            Contact Us
          </NavLink>
        </li>
      </ul>
      <div className="relative">
        <input
          type="text"
          name="text"
          id="text"
          placeholder="search..."
          className="focus:outline-none rounded-full px-3 py-1 placeholder:text-sm focus:outline-orange-500 focus:border-none"
        />
        <button className="hover:text-orange-500 absolute top-1/2 -translate-y-1/2 right-2 text-orange-500">
          <Search size={20} />
        </button>
      </div>
    </div>
  );
}
export default HamMenu;
