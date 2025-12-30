import type { CountryData } from "@/types/countryCard.types";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

function CountryCard({ item }: { item: CountryData }) {
  const [isHovered, setIsHovered] = useState(false);
  const { image_url, name, starts_at, slug } = item;
  return (
    <Link to={`/esim/${slug}`}>
      <div
        className="flex justify-between p-3 rounded-2xl bg-zinc-200 hover:scale-105 transition duration-200 cursor-pointer hover:border hover:border-teal-600 border border-transparent"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex gap-2">
          <div className="h-11 w-11 rounded-full overflow-clip">
            <img
              src={image_url}
              alt={name}
              className="h-full w-full object-cover "
            />
          </div>
          <div className="flex flex-col justify-center items-start tracking-wide leading-5">
            <span className="font-semibold">{name}</span>
            <span>Starts at ${starts_at}</span>
          </div>
        </div>

        <div>
          {isHovered ? (
            <ArrowRight size={25} className="text-teal-600" />
          ) : (
            <ArrowUpRight size={25} />
          )}
        </div>
      </div>
    </Link>
  );
}

export default CountryCard;
