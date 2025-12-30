import { Flower2, Heart, Leaf, ShieldHalf } from "lucide-react";

function ValueSection() {
  return (
    <div className="mt-10">
      <h2 className="text-3xl md:text-5xl font-bold text-center mt-20">
        <span className="text-orange-500">Our</span> Values
      </h2>
      <div className="hidden md:block border-2 border-orange-500 mt-5 w-24 mx-[975px] "></div>
      <div className="max-w-[1400px] mx-auto px-10 flex mt-10 justify-between flex-col md:flex-row gap-4">
        <div className=" flex flex-col justify-between gap-4 ">
          <div className="flex justify-center items-center gap-3 max-w-[450px]">
            <div className="flex flex-col md:items-end max-w-80">
              <p className="font-bold text-zinc-800 text-2xl">Trust</p>
              <p className="text-zinc-500 font-semibold text-sm md:text-end">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex,
                dolores.
              </p>
            </div>
            <div className="bg-orange-500 text-white p-3 rounded-full">
              <Heart />
            </div>
          </div>
          <div className="flex justify-center items-center gap-3 max-w-[450px]">
            <div className="flex flex-col md:items-end max-w-80">
              <p className="font-bold text-zinc-800 text-2xl">Always Fresh</p>
              <p className="text-zinc-500 font-semibold text-sm md:text-end">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex,
                dolores.
              </p>
            </div>
            <div className="bg-orange-500 text-white p-3 rounded-full">
              <Leaf />
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <img src="/basket-full-vegetables.png" alt="img" width={"300px"} />
        </div>
        <div className=" flex flex-col justify-between gap-4 ">
          <div className="flex justify-center items-center gap-3 max-w-[450px]">
            <div className="bg-orange-500 text-white p-3 rounded-full">
              <ShieldHalf />
            </div>
            <div className="flex flex-col max-w-80">
              <p className="font-bold text-zinc-800 text-2xl">Food Safety</p>
              <p className="text-zinc-500 font-semibold text-sm ">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex,
                dolores.
              </p>
            </div>
          </div>
          <div className="flex justify-center items-center gap-3 max-w-[450px]">
            <div className="bg-orange-500 text-white p-3 rounded-full">
              <Flower2 />
            </div>
            <div className="flex flex-col  max-w-80">
              <p className="font-bold text-zinc-800 text-2xl">100% Organic</p>
              <p className="text-zinc-500 font-semibold text-sm ">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ex,
                dolores.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ValueSection;
