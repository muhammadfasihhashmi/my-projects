import type { CountryData } from "@/types/countryCard.types";

const baseUrl = "https://portal.esimcard.com/api/landing";

export async function getCountryCards(): Promise<CountryData[]> {
  try {
    const res = await fetch(`${baseUrl}/packages/country`);
    if (!res.ok) throw new Error("something went wrong");
    const data = await res.json();
    if (data.status !== true) throw new Error("failed to fetch data");
    return data.data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    } else {
      throw new Error("something went wrong");
    }
  }
}

export async function getCountryDetails(countrySlug: string) {
  try {
    const res = await fetch(`${baseUrl}/packages/country/${countrySlug}`);
    if (!res.ok) throw new Error("something went wrong");
    const data = await res.json();
    if (data.status !== true) throw new Error("failed to fetch data");
    return data;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(error.message);
    } else {
      throw new Error("something went wrong");
    }
  }
}
