import { Button } from "@/components/ui/button";
import CountryCard from "./CountryCard";
import { useQuery } from "@tanstack/react-query";
import { getCountryCards } from "@/services/countryCard.services";
import type { CountryData } from "@/types/countryCard.types";
import TopLoader from "@/components/my-ui/TopLoader";

function CountrySims() {
  const { data, isLoading, isSuccess } = useQuery<CountryData[]>({
    queryKey: ["get-Country"],
    queryFn: getCountryCards,
  });
  console.log(data);

  return (
    <section className="mt-16">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col items-center md:items-start gap-5">
          <span className="text-2xl md:text-4xl xl:text-5xl font-semibold">
            Which Country is Calling you?
          </span>
          <span className="text-sm text-zinc-600 md:text-lg">
            Find the Perfect Data Plan with eSIMCard
          </span>
        </div>
        <div className="flex justify-evenly md:justify-start md:gap-2">
          <Button
            variant={"default"}
            className="bg-teal-600 h-13 rounded-full w-38"
          >
            Data Only eSIMs
          </Button>
          <Button
            variant={"default"}
            className="bg-teal-600 h-13 rounded-full w-38"
          >
            Data + Voice eSIMs
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-7 md:gap-y-8 ">
          {isLoading && <TopLoader />}
          {isSuccess &&
            data &&
            data
              .slice(0, 16)
              .map((item) => <CountryCard key={item.id} item={item} />)}
        </div>
      </div>
    </section>
  );
}

export default CountrySims;
