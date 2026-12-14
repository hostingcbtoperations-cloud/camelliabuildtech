import type { RenderingService } from "./types";

type Img = string;

type Link = {
  label: string;
  href: string;
};

export interface ArchRenderingService {
  template: "arch-rendering";

  slug: string;

  seo: {
    title: string;
    description: string;
  };

  hero: {
    title: string;
    image: Img;
    highlight: string;
    text: string;
    button: Link;
  };

  why: {
    title: string;
    items: {
      title: string;
      text: string;
    }[];
    button?: Link;
  };

  portfolio: {
    title: string;
    text: string;
    label: string;
    split?: boolean;

    items: {
      title: string;
      image: Img;
      span: number;
      badge?: string;
      href?: string;
    }[];
  };

  trusted: {
    title: string;
    logos: {
      name: string;
      image: Img;
    }[];
  };

  pipeline: {
    title: string;
    button: Link;

    steps: {
      label: string;
      heading: string;
      text: string;
      image: Img;
    }[];
  };

  about: {
    title: string;
    columns: string[][];
    side?: boolean;
  };

  testimonials: {
    title: string;

    people: {
      name: string;
      role: string;
      quote?: string;
    }[];

    button?: Link;
  };

  // Optional section
  related?: {
    title: string;
    text: string;

    items: {
      title: string;
      text: string;
      image: Img;
      href: string;
    }[];
  };

  matters: {
    title: string;
    text: string;

    challenge: {
      title: string;
      text: string;
    };

    answer: {
      title: string;
      text: string;
    };
  };

  faq: RenderingService["faq"];

  latest: {
    title: string;
    text: string;
    button: Link;

    items: {
      tag: string;
      date: string;
      title: string;
      text: string;
      image: Img;
      href: string;
    }[];
  };

  cta: RenderingService["cta"] & {
    text?: string;
  };

  insights: RenderingService["insights"];
}