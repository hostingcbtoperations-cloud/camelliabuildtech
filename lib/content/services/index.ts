/* Saare service pages ka registry: slug -> content.
   Naya page banana ho to: content file banao (bim-services.ts jaisi) aur yahan add karo. */

import type { ServicePage } from "./types";
import { bimServices } from "./bim-services";
import { architecturalBimServices } from "./architectural-bim-services";
import { renderingServices } from "./3d-rendering-services";
import { scanToBimServices } from "./scan-to-bim-services";
import { cadServices } from "./cad-services";
import { structuralBimServices } from "./structural-bim-services";
import { mepBimServices } from "./mep-bim-services";
import { facadeBimServices } from "./facade-bim-services";
import { revitBasedServices } from "./revit-based-services";
import { cadBasedServices } from "./cad-based-services";
import { cadDraftingServices } from "./cad-drafting-services";
import { cadConversionServices } from "./cad-conversion-services";
import { architecturalRenderingServices } from "./3d-architectural-rendering-services";
import { architecturalWalkthroughServices } from "./architectural-walkthrough-services";
import { pdfToBimConversion } from "./pdf-to-bim-conversion";
import { cadToBimConversion } from "./cad-to-bim-conversion";
import { architecturalDrawingDocumentation } from "./architectural-drawing-documentation";
import { constructionDrawings } from "./construction-drawings";
import { revitModeling } from "./revit-modeling";
import { architecturalShopDrawingsServices } from "./architectural-shop-drawings-services";
import { structuralBimModelingServices } from "./3d-structural-bim-modeling-services";
import { structuralShopDrawingsServices } from "./structural-shop-drawings-services";
import { mepBimModelingServices } from "./mep-bim-modeling-services";
import { mepClashDetectionServices } from "./mep-clash-detection-services";
import { mepCoordinationServices } from "./mep-coordination-services";
import { mepShopDrawingServices } from "./mep-shop-drawing-services";
import { spoolDrawingServices } from "./spool-drawing-services";
import { curtainWallBimModelingServices } from "./curtain-wall-bim-modeling-services";
import { structuralGlazingBimServices } from "./structural-glazing-bim-services";
import { claddingPanelBimServices } from "./cladding-panel-bim-services";
import { skylightCanopyBimModelingServices } from "./skylight-canopy-bim-modeling-services";
import { facadeDocumentationCoordinationServices } from "./facade-documentation-coordination-services";
import { facadeShopFabricationDrawingServices } from "./facade-shop-fabrication-drawing-services";
import { facadeBoqMaterialTakeoffServices } from "./facade-boq-material-takeoff-services";
import { pointCloudToBimModeling } from "./point-cloud-to-bim-modeling";
import { asBuiltBimModeling } from "./as-built-bim-modeling";
import { bimForRenovationAndRetrofit } from "./bim-for-renovation-and-retrofit";
import { heritageAndHistoricBuildingBim } from "./heritage-and-historic-building-bim";
import { bimCoordinationAndClashDetection } from "./bim-coordination-and-clash-detection";
import { asBuiltCadDrawingServices } from "./as-built-cad-drawing-services";
import { scanToCadDrafting } from "./scan-to-cad-drafting";
import { exteriorRenderingServices } from "./3d-exterior-rendering-services";
import { interiorRenderingServices } from "./3d-interior-rendering-services";
import { floorPlanRenderingServices } from "./3d-floor-plan-rendering-services";
import { walkthroughAnimationServices } from "./3d-walkthrough-and-animation-services";
import { birdsEyeViewServices } from "./birds-eye-view-services";
import { architecturalCadDraftingServices } from "./architectural-cad-drafting-services";
import { structuralCadDraftingServices } from "./structural-cad-drafting-services";
import { mepCadDraftingServices } from "./mep-cad-drafting-services";
import { civilAndSiteCadDraftingServices } from "./civil-and-site-cad-drafting-services";
import { cdSetDraftingServices } from "./cd-set-drafting-services";
import { pdfToCadConversionServices } from "./pdf-to-cad-conversion-services";
import { sketchToCadConversionServices } from "./sketch-to-cad-conversion-services";
import { twoDTo3dCadConversionServices } from "./2d-to-3d-cad-conversion-services";

const pages: ServicePage[] = [
  bimServices,
  scanToBimServices,
  cadServices,
  renderingServices,
  architecturalBimServices,
  structuralBimServices,
  mepBimServices,
  facadeBimServices,
  revitBasedServices,
  cadBasedServices,
  cadDraftingServices,
  cadConversionServices,
  architecturalRenderingServices,
  architecturalRenderingServices,
  architecturalWalkthroughServices,
  pdfToBimConversion,
  cadToBimConversion,
  architecturalDrawingDocumentation,
  constructionDrawings,
  revitModeling,
  architecturalShopDrawingsServices,
  structuralBimModelingServices,
  structuralShopDrawingsServices,
  mepBimModelingServices,
  mepClashDetectionServices,
  mepCoordinationServices,
  mepShopDrawingServices,
  spoolDrawingServices,
  curtainWallBimModelingServices,
  structuralGlazingBimServices,
  claddingPanelBimServices,
  skylightCanopyBimModelingServices,
  facadeDocumentationCoordinationServices,
  facadeShopFabricationDrawingServices,
  facadeBoqMaterialTakeoffServices,
  pointCloudToBimModeling,
  asBuiltBimModeling,
  bimForRenovationAndRetrofit,
  heritageAndHistoricBuildingBim,
  bimCoordinationAndClashDetection,
  scanToCadDrafting,
  asBuiltCadDrawingServices,
  exteriorRenderingServices,
  interiorRenderingServices,
  floorPlanRenderingServices,
  walkthroughAnimationServices,
  birdsEyeViewServices,
  architecturalCadDraftingServices,
  structuralCadDraftingServices,
  mepCadDraftingServices,
  civilAndSiteCadDraftingServices,
  cdSetDraftingServices,
  pdfToCadConversionServices,
  sketchToCadConversionServices,
  twoDTo3dCadConversionServices,
];

export const servicePages: Record<string, ServicePage> = Object.fromEntries(
  pages.map((p) => [p.slug, p]),
);

export const getServicePage = (slug: string): ServicePage | undefined =>
  servicePages[slug];

export type { ServicePage } from "./types";
