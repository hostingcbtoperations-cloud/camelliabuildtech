import type { ServicePage } from "@/lib/content/services/types";
import DetailFaq from "../detail/DetailFaq";

/** 3D Rendering page ka FAQ — ab detail pages jaisa SAME Adeco design:
 *  LEFT: title + accordion (size="adeco")  |  RIGHT: sticky "Do you have any question?" card.
 *  Design ek hi jagah (DetailFaq.tsx) — wahan badloge to dono pages pe badlega. */
export default function CenteredFaq({ faq }: { faq: ServicePage["faq"] }) {
  return <DetailFaq faq={faq} />;
}