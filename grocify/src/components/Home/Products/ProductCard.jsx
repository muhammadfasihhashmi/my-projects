import { Heart, Plus } from "lucide-react";

function ProductCard({ product }) {
  return (
    <div className="bg-gray-100 rounded-2xl p-5 flex flex-col">
      <div className="flex justify-between mb-3">
        <Heart className="stroke-none fill-slate-300" />
        <div className="bg-orange-500 p-1 rounded-lg text-white">
          <Plus strokeWidth={3} />
        </div>
      </div>

      <div className="flex justify-center mb-4 ">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain rounded-xl"
        />
      </div>

      <div className="flex flex-col items-center gap-2 flex-grow">
        <p className="text-2xl font-semibold">{product.name}</p>
        <p className="font-semibold">{product.price}</p>
        <button className="bg-orange-500 py-2 px-4 rounded-lg text-white font-semibold mt-auto">
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
