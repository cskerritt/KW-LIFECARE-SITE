import type { City } from "@/types";
import { newYorkCities } from "./new-york";
import { newJerseyCities } from "./new-jersey";
import { alabamaCities } from "./alabama";
import { alaskaCities } from "./alaska";
import { americanSamoaCities } from "./american-samoa";
import { arizonaCities } from "./arizona";
import { arkansasCities } from "./arkansas";
import { californiaCities } from "./california";
import { coloradoCities } from "./colorado";
import { connecticutCities } from "./connecticut";
import { delawareCities } from "./delaware";
import { districtOfColumbiaCities } from "./district-of-columbia";
import { floridaCities } from "./florida";
import { georgiaCities } from "./georgia";
import { guamCities } from "./guam";
import { hawaiiCities } from "./hawaii";
import { idahoCities } from "./idaho";
import { illinoisCities } from "./illinois";
import { indianaCities } from "./indiana";
import { iowaCities } from "./iowa";
import { kansasCities } from "./kansas";
import { kentuckyCities } from "./kentucky";
import { louisianaCities } from "./louisiana";
import { maineCities } from "./maine";
import { marylandCities } from "./maryland";
import { massachusettsCities } from "./massachusetts";
import { michiganCities } from "./michigan";
import { minnesotaCities } from "./minnesota";
import { mississippiCities } from "./mississippi";
import { missouriCities } from "./missouri";
import { montanaCities } from "./montana";
import { nebraskaCities } from "./nebraska";
import { nevadaCities } from "./nevada";
import { newHampshireCities } from "./new-hampshire";
import { newMexicoCities } from "./new-mexico";
import { northCarolinaCities } from "./north-carolina";
import { northDakotaCities } from "./north-dakota";
import { northernMarianaIslandsCities } from "./northern-mariana-islands";
import { ohioCities } from "./ohio";
import { oklahomaCities } from "./oklahoma";
import { oregonCities } from "./oregon";
import { pennsylvaniaCities } from "./pennsylvania";
import { puertoRicoCities } from "./puerto-rico";
import { rhodeIslandCities } from "./rhode-island";
import { southCarolinaCities } from "./south-carolina";
import { southDakotaCities } from "./south-dakota";
import { tennesseeCities } from "./tennessee";
import { texasCities } from "./texas";
import { utahCities } from "./utah";
import { usVirginIslandsCities } from "./us-virgin-islands";
import { vermontCities } from "./vermont";
import { virginiaCities } from "./virginia";
import { washingtonCities } from "./washington";
import { westVirginiaCities } from "./west-virginia";
import { wisconsinCities } from "./wisconsin";
import { wyomingCities } from "./wyoming";

const allCities: Record<string, City[]> = {
  "new-york": newYorkCities,
  "new-jersey": newJerseyCities,
  "alabama": alabamaCities,
  "alaska": alaskaCities,
  "american-samoa": americanSamoaCities,
  "arizona": arizonaCities,
  "arkansas": arkansasCities,
  "california": californiaCities,
  "colorado": coloradoCities,
  "connecticut": connecticutCities,
  "delaware": delawareCities,
  "district-of-columbia": districtOfColumbiaCities,
  "florida": floridaCities,
  "georgia": georgiaCities,
  "guam": guamCities,
  "hawaii": hawaiiCities,
  "idaho": idahoCities,
  "illinois": illinoisCities,
  "indiana": indianaCities,
  "iowa": iowaCities,
  "kansas": kansasCities,
  "kentucky": kentuckyCities,
  "louisiana": louisianaCities,
  "maine": maineCities,
  "maryland": marylandCities,
  "massachusetts": massachusettsCities,
  "michigan": michiganCities,
  "minnesota": minnesotaCities,
  "mississippi": mississippiCities,
  "missouri": missouriCities,
  "montana": montanaCities,
  "nebraska": nebraskaCities,
  "nevada": nevadaCities,
  "new-hampshire": newHampshireCities,
  "new-mexico": newMexicoCities,
  "north-carolina": northCarolinaCities,
  "north-dakota": northDakotaCities,
  "northern-mariana-islands": northernMarianaIslandsCities,
  "ohio": ohioCities,
  "oklahoma": oklahomaCities,
  "oregon": oregonCities,
  "pennsylvania": pennsylvaniaCities,
  "puerto-rico": puertoRicoCities,
  "rhode-island": rhodeIslandCities,
  "south-carolina": southCarolinaCities,
  "south-dakota": southDakotaCities,
  "tennessee": tennesseeCities,
  "texas": texasCities,
  "utah": utahCities,
  "us-virgin-islands": usVirginIslandsCities,
  "vermont": vermontCities,
  "virginia": virginiaCities,
  "washington": washingtonCities,
  "west-virginia": westVirginiaCities,
  "wisconsin": wisconsinCities,
  "wyoming": wyomingCities,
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
