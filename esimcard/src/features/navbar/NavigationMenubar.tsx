import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { ShoppingCart, User } from "lucide-react";
import { Link } from "react-router-dom";

const partnerWithUs = [
  { label: "Distribution Partner", to: "" },
  { label: "Affiliate Partner", to: "" },
  { label: "eSIM reseller API", to: "" },
];
const more = [
  { label: "eSIM compatible phones", to: "" },
  { label: "International calling", to: "" },
  { label: "FAQS", to: "" },
  { label: "Help center", to: "" },
  { label: "About us", to: "" },
  { label: "Blog", to: "" },
  { label: "Contact info", to: "" },
  { label: "What is an esim", to: "" },
];

function NavigationMenubar() {
  return (
    <div className="hidden xl:block ">
      <NavigationMenu viewport={false}>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to={""} className="!p-0">
                <span className="rounded-full py-2 px-4 font-semibold hover:bg-teal-600 hover:text-white transition-colors duration-200">
                  Buy eSIM
                </span>
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link to={""} className="!p-0">
                <span className="rounded-full py-2 px-4 font-semibold hover:bg-teal-600 hover:text-white transition-colors duration-200">
                  Virtual Number
                </span>
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger className="cursor-pointer rounded-full py-2 px-4 font-semibold hover:!bg-teal-600 hover:!text-white transition-colors duration-200">
              Partner With Us
            </NavigationMenuTrigger>
            <NavigationMenuContent className="!rounded-2xl z-50">
              <ul className="w-42 ">
                {partnerWithUs.map((item, index) => (
                  <li key={index}>
                    <NavigationMenuLink asChild>
                      <Link to={item.to}>{item.label}</Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuTrigger className="cursor-pointer rounded-full py-2 px-4 font-semibold hover:!bg-teal-600 hover:!text-white transition-colors duration-200">
              More
            </NavigationMenuTrigger>
            <NavigationMenuContent className="!rounded-2xl z-50 ">
              <ul className="w-48 ">
                {more.map((item, index) => (
                  <li key={index}>
                    <NavigationMenuLink asChild>
                      <Link to={item.to}>{item.label}</Link>
                    </NavigationMenuLink>
                  </li>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <div>
              <Button
                variant="secondary"
                className="rounded-full py-2 px-4 cursor-pointer hover:bg-teal-600 hover:text-white transition-colors duration-200"
              >
                <ShoppingCart className="size-5" />
              </Button>
            </div>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink>
              <div className="flex justify-center items-center gap-2 rounded-full py-2 px-4 cursor-pointer hover:bg-teal-600 hover:text-white transition-colors duration-200">
                <User strokeWidth={2} size={16} className="hover:text-white" />
                <span className="font-semibold">Login</span>
              </div>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

export default NavigationMenubar;
