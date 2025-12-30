import CategoryCard from "./CategoryCard";

const CategorySection = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-10 mt-10  ">
      <h2 className="text-3xl md:text-5xl font-bold text-center mt-20">
        <span className="text-orange-500">Shop</span> by Category
      </h2>
      <div className="hidden md:block border-2 border-orange-500 mt-5 w-24 mx-[760px] "></div>
      <div className="md:flex justify-between mt-3">
        <CategoryCard
          content={"fruits & veggies"}
          img={"/fruits-and-veggies.png"}
          to={"/fruits-and-veggies"}
        />
        <CategoryCard
          content={"Dairy & Eggs"}
          img={"/dairy-and-eggs.png"}
          to={"/dairy-and-eggs"}
        />
        <CategoryCard
          content={"Meat and Seafood"}
          img={"/meat-and-seafood.png"}
          to={"/meat-and-seafood"}
        />
      </div>
    </div>
  );
};

export default CategorySection;
