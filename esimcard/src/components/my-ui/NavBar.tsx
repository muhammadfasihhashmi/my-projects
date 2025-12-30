import { ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import NavigationMenubar from "@/features/navbar/NavigationMenubar";

function NavBar() {
  return (
    <header className="flex justify-between items-center h-[40px] md:h-[57px] mt-4 mx-3 md:mx-6 lg:mx-4 xl:mx-11">
      <div className="relative h-[40px] w-[100px] md:h-[57px] md:w-[137px]">
        <Link to={"/"}>
          <img src="logo.webp" alt="logo" className="absolute" />
        </Link>
      </div>

      <div className="xl:hidden">
        <Button variant="secondary" className="rounded-full">
          <ShoppingCart className="size-5" />
        </Button>
      </div>

      <NavigationMenubar />
    </header>
  );
}

export default NavBar;
