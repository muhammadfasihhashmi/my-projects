import React from "react";
import ProductCard from "./ProductCard";
import { useDispatch, useSelector } from "react-redux";
import { vegetables } from "../../../data/data";
import { toggleViewAll } from "../../../Redux/Slices/viewAllSlice";

function VegetablesProduct() {
  const viewAll = useSelector((state) => state.viewAll.viewAll);
  const dispatch = useDispatch();
  const visibleProducts = viewAll ? vegetables : vegetables.slice(0, 8);
  return (
    <div className="max-w-[1400px] mx-auto px-10 mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <button
          onClick={() => dispatch(toggleViewAll())}
          className="bg-orange-500 py-2 px-4 rounded-xl text-center text-white font-semibold"
        >
          {viewAll ? "view Less" : "view All"}
        </button>
      </div>
    </div>
  );
}

export default VegetablesProduct;
