import { architecturalCadDraftingServices } from "./architectural-cad-drafting-services";
import { structuralCadDraftingServices } from "./structural-cad-drafting-services";
import { mepCadDraftingServices } from "./mep-cad-drafting-services";
import { civilAndSiteCadDraftingServices } from "./civil-and-site-cad-drafting-services";
import { cdSetDraftingServices } from "./cd-set-drafting-services";
import { pdfToCadConversionServices } from "./pdf-to-cad-conversion-services";
import { sketchToCadConversionServices } from "./sketch-to-cad-conversion-services";
import { twoDTo3dCadConversionServices } from "./2d-to-3d-cad-conversion-services";

export const cadSubServices = [
  architecturalCadDraftingServices,
  structuralCadDraftingServices,
  mepCadDraftingServices,
  civilAndSiteCadDraftingServices,
  cdSetDraftingServices,
  pdfToCadConversionServices,
  sketchToCadConversionServices,
  twoDTo3dCadConversionServices,
];
