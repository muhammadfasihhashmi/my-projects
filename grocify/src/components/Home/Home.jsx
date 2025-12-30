import { Outlet } from "react-router-dom";
import CategorySection from "./CategorySection";
import HeroSection from "./HeroSection";
import ValueSection from "./ValueSection";

import ProductSectionTab from "./ProductSectionTab";

function Home() {
  return (
    <>
      <HeroSection />
      <CategorySection />
      <ValueSection />
      <ProductSectionTab />
      <Outlet />
    </>
  );
}

export default Home;
