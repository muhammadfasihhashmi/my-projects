import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
const flags = [
  { src: "usa.svg", alt: "USA" },
  { src: "uk.svg", alt: "UK" },
  { src: "japan.svg", alt: "Japan" },
  { src: "uae.svg", alt: "UAE" },
  { src: "turkey.svg", alt: "Turkey" },
  { src: "spain.svg", alt: "Spain" },
  { src: "russia.svg", alt: "Russia" },
];
function HeroSection() {
  return (
    <section className="mt-10 grid xl:grid-cols-[1fr_516px] gap-14 items-center">
      <div className="space-y-8">
        <div className="flex flex-col gap-6 ">
          <h1 className="text-center md:text-start text-4xl xl:text-6xl tracking-wide ">
            <span className="font-bold">eSIM </span>Card
            <br />
            We
            <span className="font-bold"> Connect</span>
            <br />
            You
            <span className="font-bold text-teal-600"> Globally</span>
          </h1>
          <p className="text-sm  xl:text-xl md:text-md opacity-80 tracking-wide">
            Travel Smart with Affordable eSIM Data Plans and High Speed
            Internet. Our eSIMs Offer Coverage in Nearly Every Corner of the
            World!
          </p>
        </div>
        <div className="mt-12">
          <div className="flex justify-center md:justify-start">
            {flags.map((flag, index) => (
              <div
                key={index}
                className={`h-10 w-10 transform hover:scale-125 transition duration-200 cursor-pointer ${
                  index !== 0 ? "-ml-2" : ""
                }`}
              >
                <img
                  src={flag.src}
                  alt={flag.alt}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 mt-12 flex flex-col xl:flex-row xl:space-x-3">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search your destination"
              className="h-12 rounded-full shadow-lg xl:w-[600px]"
            />
            <Search
              color="teal"
              className="absolute top-1/2 -translate-y-1/2 right-3"
            />
          </div>
          <div>
            <Button
              variant={"secondary"}
              className="bg-teal-600 text-white w-full -3 h-12 rounded-xl hover:bg-teal-800 cursor-pointer"
            >
              Explore all countries
            </Button>
          </div>
        </div>
      </div>
      <div className="hidden xl:block border relative">
        <div>
          <img src="hero.webp" alt="hero image" />
        </div>
        <div className="flex gap-10 absolute bottom-18 left-20 w-[350px]">
          <div>
            <img src="playLink.svg" alt="google play" />
          </div>
          <div>
            <img src="appleLink.svg" alt="apple store" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
