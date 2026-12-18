export type ListItem = string | { label: string; text: string };

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: ListItem[] }
  | { type: "note"; text: string }
  | { type: "contact"; rows: { label: string; value: string; href?: string }[] };

export interface LegalSection {
  id: string;
  title: string;
  blocks: Block[];
}

export interface LegalDoc {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: string[];
  sections: LegalSection[];
}
