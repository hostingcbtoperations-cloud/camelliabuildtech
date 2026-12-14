/* Saare service pages ka registry: slug -> content.
   Naya page banana ho to: content file banao (bim-services.ts jaisi) aur yahan add karo. */

import type { ServicePage } from "./types";
import { bimServices } from "./bim-services";
import { architecturalBimServices } from "./architectural-bim-services";
import { renderingServices } from "./3d-rendering-services";

const pages: ServicePage[] = [bimServices, architecturalBimServices, renderingServices];

export const servicePages: Record<string, ServicePage> = Object.fromEntries(pages.map((p) => [p.slug, p]));

export const getServicePage = (slug: string): ServicePage | undefined => servicePages[slug];

export type { ServicePage } from "./types";
