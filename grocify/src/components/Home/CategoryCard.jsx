import { Link } from "react-router-dom";

const CategoryCard = ({ content, img, to }) => {
  return (
    <div className=" max-w-[415px] mt-10 p-5 flex flex-col gap-3 rounded-xl bg-gradient-to-b from-white to-zinc-300">
      <img src={img} alt="img" className=" h-[165px] w-[400px]" />
      <p className="font-bold text-2xl text-zinc-800">{content}</p>
      <p className="text-sm font-semibold text-zinc-500">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum,
        consectetur!
      </p>
      <Link to={to}>
        <button className="bg-orange-500 text-white font-semibold mt-5 h-10 w-full rounded-xl bg-gradient-to-b from-orange-400 to-orange-600">
          See All
        </button>
      </Link>
    </div>
  );
};

export default CategoryCard;
