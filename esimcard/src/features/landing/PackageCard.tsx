import { Label } from "@radix-ui/react-label";
import { RadioGroup, RadioGroupItem } from "@radix-ui/react-radio-group";
import { ArrowUpRight, Calendar, Globe } from "lucide-react";

function PackageCard({ simPackages }) {
  return (
    <RadioGroup
      defaultValue={simPackages[0]?.id}
      className="grid grid-cols-2 md:grid-cols-3 gap-4 "
      onValueChange={(value) => console.log("Selected value:", value)}
    >
      {simPackages?.map((simPackage) => (
        <div
          key={simPackage.id}
          className="space-y-2 p-3 rounded-2xl border-2 border-gray-200 shadow-lg hover:border-teal-700 transition-colors duration-200 "
        >
          <RadioGroupItem
            value={simPackage.id}
            id={`option-${simPackage.id}`}
            onClick={() => console.log("Clicked:", simPackage.id)}
            className="h-5 w-5 rounded-full border-2 border-teal-600 flex items-center justify-center data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600 "
          />
          <Label
            htmlFor={`option-${simPackage.id}`}
            className="flex flex-col items-start gap-3"
          >
            <div>
              <p className="text-lg font-semibold">
                {simPackage.data_quantity === -1
                  ? "Unlimited "
                  : simPackage.data_quantity}
                {simPackage.data_unit}
              </p>
              <div className="flex items-center gap-1 text-zinc-500 font-normal">
                <Calendar size={15} />
                <p className="text-[0.8rem]">
                  {simPackage.package_validity}
                  {simPackage.package_validity_unit}
                </p>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1">
                <p className="text-lg font-semibold">${simPackage.price}</p>
                <p className="text-[0.8rem] text-zinc-500">
                  {simPackage.price_currency}
                </p>
              </div>
              <div className="flex items-center gap-1 text-zinc-500 font-normal">
                <Globe size={15} strokeWidth={1.5} />
                <p className="text-[0.8rem]">{simPackage.countries[0].name}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <p className="text-sm font-normal text-teal-500">view details</p>
              <ArrowUpRight size={18} className="text-teal-600" />
            </div>
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}

export default PackageCard;
