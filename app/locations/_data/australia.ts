import type { Country } from "./types";
import { region } from "./helpers";

export const australia: Country = {
  name: "Australia",
  slug: "australia",
  inSentence: "Australia",
  adjective: "Australian",
  regionLabel: "State",
  regionLabelPlural: "States & Territories",
  placeLabel: "City",
  summary: "Reliable BIM and drafting services for Australia's built environment.",
  codes: "NCC, AS/NZS standards and more",
  featuredCount: 20,
  states: [
    region("New South Wales", "NSW", ["Sydney", "Newcastle", "Wollongong", "Parramatta", "Central Coast", "Albury"],
      "Apartment and mixed-use work around Sydney calls for well-documented, coordinated designs before construction starts."),
    region("Victoria", "VIC", ["Melbourne", "Geelong", "Ballarat", "Bendigo", "Shepparton"],
      "Melbourne's mix of high-rise, education and heritage projects needs both new-build coordination and reliable as-built models."),
    region("Queensland", "QLD", ["Brisbane", "Gold Coast", "Sunshine Coast", "Townsville", "Cairns", "Toowoomba"],
      "Cyclonic wind design matters in the north of the state, while the south-east sees steady residential and infrastructure work."),
    region("Western Australia", "WA", ["Perth", "Fremantle", "Bunbury", "Geraldton", "Mandurah"],
      "Mining and resources projects sit alongside commercial work in Perth, both with a strong need for structural steel and services models."),
    region("South Australia", "SA", ["Adelaide", "Mount Gambier", "Whyalla"]),
    region("Tasmania", "TAS", ["Hobart", "Launceston", "Devonport"]),
    region("Australian Capital Territory", "ACT", ["Canberra"]),
    region("Northern Territory", "NT", ["Darwin", "Alice Springs", "Palmerston"],
      "Darwin's cyclonic winds, heat and humidity shape structural, envelope and cooling design."),
  ],
};
