import type { Country } from "./types";
import { region } from "./helpers";

export const netherlands: Country = {
  name: "Netherlands",
  slug: "netherlands",
  inSentence: "the Netherlands",
  adjective: "Dutch",
  regionLabel: "Province",
  regionLabelPlural: "Provinces",
  placeLabel: "City",
  summary: "BIM and design collaboration for the Netherlands' AEC industry.",
  codes: "Bbl, NEN, Eurocodes and more",
  featuredCount: 20,
  states: [
    region("North Holland", "NL", ["Amsterdam", "Haarlem", "Zaandam", "Hoofddorp", "Alkmaar"],
      "Dense city sites, historic buildings and data centers around Amsterdam call for accurate existing-condition models and close MEP coordination."),
    region("South Holland", "NL", ["Rotterdam", "The Hague", "Leiden", "Delft", "Dordrecht"],
      "Port, industrial and high-rise projects around Rotterdam often sit on soft ground, so structure and foundations need early coordination."),
    region("Utrecht Province", "NL", ["Utrecht", "Amersfoort", "Nieuwegein"],
      "Office, healthcare and housing projects in and around Utrecht often involve renovating or extending buildings that stay in use."),
    region("North Brabant", "NL", ["Eindhoven", "Tilburg", "Breda", "'s-Hertogenbosch"],
      "High-tech manufacturing around Eindhoven needs precise structural and process services models."),
    region("Gelderland", "NL", ["Arnhem", "Nijmegen", "Apeldoorn"]),
    region("Overijssel", "NL", ["Zwolle", "Enschede", "Deventer"]),
    region("Limburg", "NL", ["Maastricht", "Venlo", "Heerlen"]),
    region("Groningen Province", "NL", ["Groningen", "Delfzijl"]),
    region("Friesland", "NL", ["Leeuwarden", "Drachten"]),
    region("Drenthe", "NL", ["Assen", "Emmen"]),
    region("Flevoland", "NL", ["Almere", "Lelystad"]),
    region("Zeeland", "NL", ["Middelburg", "Vlissingen"]),
  ],
};
