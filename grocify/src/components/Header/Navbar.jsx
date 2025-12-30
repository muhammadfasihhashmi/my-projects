import { Heart, Logs, Menu, Search, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";
import HamMenu from "./HamMenu";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const [hamBurger, setHamBurger] = useState(false);
  function handleHamBurger() {
    setHamBurger(!hamBurger);
  }
  const [isScrolled, setIsScrolled] = useState(false);
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10);
    }
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  // console.log(isScrolled);

  return (
    <header
      className={`fixed top-0 right-0 left-0 bg-white z-50 ${
        isScrolled ? "shadow-md" : ""
      }`}
    >
      <nav className="max-w-[1400px] mx-auto px-10 h-[12vh] flex justify-between items-center">
        <Link to={"/"}>
          <p className="text-zinc-800 text-3xl font-bold">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </p>
        </Link>

        <ul className="hidden md:flex gap-5 font-semibold text-zinc-800 ">
          <li>
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `${isActive ? "text-orange-500" : ""}`
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/about"}
              className={({ isActive }) =>
                `${isActive ? "text-orange-500" : ""}`
              }
            >
              About Us
            </NavLink>
          </li>
          <li>
            <NavLink
              to={"/contact"}
              className={({ isActive }) =>
                `${isActive ? "text-orange-500" : ""}`
              }
            >
              Contact Us
            </NavLink>
          </li>
        </ul>
        <div className="flex gap-3 items-center">
          <div className="hidden md:flex rounded-full border-2 border-orange-500 p-1 px-3 h-10">
            <input
              type="text"
              name="text"
              id="text"
              placeholder="search..."
              className="focus:outline-none"
            />
            <button className="hover:text-orange-500">
              <Search size={20} />
            </button>
          </div>
          <Heart size={20} className="hover:text-orange-500 cursor-pointer" />
          <ShoppingBag
            size={20}
            className="hover:text-orange-500 cursor-pointer"
          />
          <div onClick={handleHamBurger} className="md:hidden">
            {hamBurger ? <Logs /> : <Menu />}
          </div>
          {hamBurger && <HamMenu />}
        </div>
      </nav>
    </header>
  );
}
export default Navbar;
