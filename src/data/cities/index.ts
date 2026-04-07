import type { City } from "@/types";
import { newYorkCities } from "./new-york";
import { newJerseyCities } from "./new-jersey";

const allCities: Record<string, City[]> = {
  "new-york": newYorkCities,
  "new-jersey": newJerseyCities,
};

export function getCitiesByState(stateSlug: string): City[] {
  return allCities[stateSlug] ?? [];
}

export function getCityBySlug(stateSlug: string, citySlug: string): City | undefined {
  const cities = allCities[stateSlug];
  return cities?.find((c) => c.slug === citySlug);
}

export function getAllCities(): City[] {
  return Object.values(allCities).flat();
}

export function getStatesWithCities(): string[] {
  return Object.keys(allCities);
}
