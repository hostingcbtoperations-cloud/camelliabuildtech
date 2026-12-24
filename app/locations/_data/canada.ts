import type { Country } from "./types";
import { region } from "./helpers";

export const canada: Country = {
  name: "Canada",
  slug: "canada",
  inSentence: "Canada",
  adjective: "Canadian",
  regionLabel: "Province",
  regionLabelPlural: "Provinces",
  placeLabel: "City",
  summary: "BIM, CAD and coordination support for Canadian projects.",
  codes: "NBC, CSA, ASHRAE and more",
  featuredCount: 10,
  states: [
    region("Ontario", "ON", ["Toronto", "Ottawa", "Mississauga", "Hamilton", "London", "Kitchener"],
      "Projects follow the Ontario Building Code, and high-rise residential work in the Toronto area keeps demand high for coordinated drawings."),
    region("British Columbia", "BC", ["Vancouver", "Victoria", "Surrey", "Burnaby", "Kelowna"],
      "Seismic design, the BC Energy Step Code and mass timber construction all benefit from early model coordination."),
    region("Quebec", "QC", ["Montreal", "Quebec City", "Laval", "Gatineau"]),
    region("Alberta", "AB", ["Calgary", "Edmonton", "Red Deer", "Lethbridge"],
      "Cold winters and a strong industrial sector put the focus on envelope detailing, structural steel and process systems."),
    region("Manitoba", "MB", ["Winnipeg", "Brandon"]),
    region("Saskatchewan", "SK", ["Saskatoon", "Regina"]),
    region("Nova Scotia", "NS", ["Halifax", "Sydney"]),
    region("New Brunswick", "NB", ["Moncton", "Saint John", "Fredericton"]),
    region("Newfoundland and Labrador", "NL", ["St. John's", "Corner Brook"]),
    region("Prince Edward Island", "PE", ["Charlottetown", "Summerside"]),
  ],
};
