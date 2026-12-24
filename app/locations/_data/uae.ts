import type { Country } from "./types";
import { region } from "./helpers";

export const uae: Country = {
  name: "United Arab Emirates",
  slug: "uae",
  inSentence: "the UAE",
  adjective: "UAE",
  regionLabel: "Emirate",
  regionLabelPlural: "Emirates",
  placeLabel: "Area",
  summary: "End-to-end BIM and CAD support for UAE's dynamic construction market.",
  codes: "Local authority codes, ASHRAE, NFPA and more",
  featuredCount: 20,
  states: [
    region("Dubai", "UAE", ["Downtown Dubai", "Dubai Marina", "Business Bay", "Jumeirah Lake Towers", "Palm Jumeirah", "Deira", "Al Quoz", "Dubai South", "Jebel Ali"],
      "Dubai Municipality has BIM requirements for many larger buildings, and high-rise and villa projects here often move from design to site quickly."),
    region("Abu Dhabi", "UAE", ["Abu Dhabi City", "Al Ain", "Yas Island", "Saadiyat Island", "Al Reem Island", "Masdar City", "Khalifa City"],
      "Cultural, residential and energy projects in Abu Dhabi put weight on cooling loads, sustainability targets and careful MEP coordination."),
    region("Sharjah", "UAE", ["Sharjah City", "Al Majaz", "Al Khan", "Khor Fakkan"],
      "Residential, education and light industrial work in Sharjah benefits from clear drawing sets and well-coordinated services."),
    region("Ajman", "UAE", ["Ajman City", "Al Jurf"]),
    region("Ras Al Khaimah", "UAE", ["Ras Al Khaimah City", "Al Hamra", "Al Marjan Island"],
      "Resort and hospitality development along the coast needs coordinated architectural, structural and MEP packages."),
    region("Fujairah", "UAE", ["Fujairah City", "Dibba"]),
    region("Umm Al Quwain", "UAE", ["Umm Al Quwain City"]),
  ],
};
