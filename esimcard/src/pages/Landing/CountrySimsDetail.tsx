import { getCountryDetails } from "@/services/countryCard.services";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { Switch } from "@/components/ui/switch";
import { Minus, Plane, Plus, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import PackageCard from "@/features/landing/PackageCard";
import { useState } from "react";
import TopLoader from "@/components/my-ui/TopLoader";

function CountrySimsDetail() {
  const { countrySlug } = useParams();

  const { data, isLoading, isSuccess } = useQuery({
    queryKey: ["get-countrdetails"],
    queryFn: () => getCountryDetails(countrySlug ?? ""),
  });

  const { packages } = data?.data?.data ?? {};

  const [unlimitedPackages, setUnlimitedPackages] = useState(false);
  const filteredPackages = unlimitedPackages
    ? packages?.filter(
        (simPackage) => simPackage.data_allowance === "UNLIMITED"
      )
    : packages?.filter((simPackage) => simPackage.data_allowance === "LIMITED");

  if (isLoading) return <TopLoader />;
  if (isSuccess)
    return (
      <main className="mt-16 mx-3 md:mx-6 lg:mx-4 xl:mx-11 ">
        <section>
          <div className="grid xl:grid-cols-2 gap-10">
            <div className="border-2 border-gray-200 p-3 xl:p-0 flex flex-col gap-4 xl:gap-0  justify-center xl:justify-start items-center xl:items-start rounded-4xl shadow-lg">
              <div className="flex gap-1 xl:px-3 xl:pt-4 text-zinc-600">
                <span className="font-semibold">Prepaid Travel</span>
                <Plane />
              </div>
              <div className="flex items-center gap-2 xl:p-3">
                <div className="h-11 w-11 rounded-full overflow-hidden">
                  <img
                    src={data?.data?.data?.image_url}
                    alt="image_url"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div>
                  <h1 className="font-bold text-2xl md:text-4xl">
                    eSIM For {data?.data?.data?.name}
                  </h1>
                </div>
              </div>
              <div className="xl:hidden">
                <span className="text-sm md:text-[1rem]">
                  Get the best eSIM for {data?.data?.data?.name} travel from
                  eSIMCard. Enjoy seamless connectivity and affordable unlimited
                  data plans. Stay connected wherever you go.
                </span>
              </div>
              <div className="hidden xl:flex  xl:h-[655px] w-full relative">
                <img
                  src={data?.data?.data?.cover_image}
                  alt="cover_image"
                  className="rounded-b-4xl object-cover"
                />
                <span className="text-xl mb-5 absolute text-center bottom-0 text-white">
                  Get the best eSIM for {data?.data?.data?.name} travel from
                  eSIMCard. Enjoy seamless connectivity and affordable unlimited
                  data plans. Stay connected wherever you go.
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-[1.8rem]">
              <h2 className="text-center text-xl xl:text-2xl xl:text-start   font-semibold">
                Pick the Best eSIM Plans for {data?.data?.data?.name} Travel
              </h2>
              <div>
                <div className="flex items-center gap-3">
                  <p className="text-sm font-medium">Standard Plans</p>
                  <Switch
                    checked={unlimitedPackages}
                    onCheckedChange={setUnlimitedPackages}
                    className="data-[state=checked]:bg-teal-600 data-[state=unchecked]:bg-gray-300"
                  />
                  <p className="text-sm font-medium">Unlimited Data</p>
                </div>
              </div>
              <div className="overflow-y-auto h-[480px]">
                <PackageCard simPackages={filteredPackages} />
              </div>
              <div className="grid grid-cols-[auto_1fr] gap-3 mt-3">
                <div className="flex w-30 border-2 border-zinc-300 rounded-2xl justify-between items-center p-2 shadow-lg">
                  <div>
                    <span>
                      <Minus />
                    </span>
                  </div>
                  <div className="h-6 border-l border-zinc-600"></div>
                  <div className="text-xl">1</div>
                  <div className="h-6 border-l border-zinc-600"></div>
                  <div>
                    <Plus />
                  </div>
                </div>
                <Button
                  variant={"default"}
                  className="bg-teal-600 hover:bg-white w-full hover:ring-2 hover:ring-teal-600 hover:text-black cursor-pointer h-13 "
                >
                  Add to cart
                </Button>
              </div>
              <div className="flex gap-2 items-center">
                <Smartphone />
                <p className="text-lg">Chech if your device support eSIM</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    );
}

export default CountrySimsDetail;
