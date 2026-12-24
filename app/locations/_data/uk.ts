import type { Country } from "./types";
import { region } from "./helpers";

export const uk: Country = {
  name: "United Kingdom",
  slug: "uk",
  inSentence: "the UK",
  adjective: "UK",
  regionLabel: "Nation",
  regionLabelPlural: "Nations",
  placeLabel: "City",
  summary: "Scalable design and modeling support for the UK market.",
  codes: "Building Regulations, BS EN, ISO 19650 and more",
  featuredCount: 20,
  states: [
    region("England", "UK", ["London", "Manchester", "Birmingham", "Leeds", "Liverpool", "Bristol", "Sheffield", "Newcastle upon Tyne", "Nottingham", "Leicester", "Southampton", "Cambridge", "Oxford", "Reading", "Brighton"],
      "Many clients in England expect information managed to ISO 19650, and refurbishment of older buildings makes accurate as-built models valuable from day one."),
    region("Scotland", "UK", ["Edinburgh", "Glasgow", "Aberdeen", "Dundee", "Inverness", "Stirling"],
      "Scotland has its own building standards system, and its stock of traditional stone buildings suits scan-based modeling before renovation."),
    region("Wales", "UK", ["Cardiff", "Swansea", "Newport", "Wrexham"],
      "Projects in Wales follow Welsh building regulations, with housing, education and healthcare work all relying on coordinated drawing sets."),
    region("Northern Ireland", "UK", ["Belfast", "Derry", "Lisburn", "Newry"],
      "Northern Ireland has its own building regulations, so drawing packages need to be set up for local requirements from the start."),
  ],
};
