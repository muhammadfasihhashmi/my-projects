import React from "react";
import SeaFoodProducts from "../Home/Products/SeaFoodProducts";

function MeatAndSeafood() {
  return (
    <>
      <div className="h-80 relative">
        <img
          src="seafood-banner.jpg"
          alt="banner"
          className="w-full h-full object-cover "
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white bg-transparent backdrop-blur-lg p-5 text-md md:text-4xl font-bold border-2 border-transparent rounded-2xl">
          Meat and Seafood
        </h1>
      </div>
      <div className="mt-10">
        <h2 className="text-3xl md:text-5xl font-bold text-center mt-20">
          <span className="text-orange-500">Seafood</span> Products
        </h2>
        <SeaFoodProducts />
      </div>
    </>
  );
}

export default MeatAndSeafood;
