import { cn } from "@/lib/utils";
import SectionLabel from "@/components/ui/SectionLabel";
import SplitReveal from "@/components/ui/SplitReveal";

interface SectionHeadProps {
  tag?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  dark?: boolean;
  /** heading ki max width (lines wahi tootein jo design me hain) */
  titleWidth?: string;
  className?: string;
}

/* Adeco font stack */
const SWITZER = "font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue_Light','Helvetica_Neue',Helvetica,Arial,'Lucida_Grande',sans-serif]";

/** Service pages ka common heading block: tag + letter-reveal heading (80px) + text.
    DEFAULT: center (label + title + text beech me). Left chahiye to align="left" do.
    titleWidth default 1000px: 80px title 760px me bahut lines me toot-ta tha */
export default function SectionHead({ tag, title, text, align = "center", dark, titleWidth = "max-w-[1000px]", className }: SectionHeadProps) {
  const center = align === "center";
  return (
    <div className={cn(center && "text-center", className)}>
      {/* tag: COMMON SectionLabel (poori site me same) — 29px / 14px 600 uppercase / 10px kate kone.
          Label ka apna 30px neeche margin hai, isliye title pe alag mt nahi */}
      {tag && <SectionLabel align={center ? "center" : "start"}>{tag}</SectionLabel>}
      <SplitReveal
        text={title}
        fromClassName={dark ? "text-white/30" : "text-slate-300"}
        className={cn(
          // Main title (Adeco CSS): Switzer / 80px / 700 / line-height 80px / letter-spacing -3.2px
          // chhoti screen pe 40px tak (line-height 1, -0.04em = same ratio)
          SWITZER,
          "m-0 text-[clamp(40px,5.2vw,80px)] leading-[1] font-bold tracking-[-0.04em]",
          "lg:text-[80px] lg:leading-[80px] lg:tracking-[-3.2px]",
          dark ? "text-white" : "text-[#000000]",
          center && "mx-auto",
          titleWidth,
        )}
      />
      {text && (
        <p className={cn("mt-4 text-base leading-[1.6] text-slate-600 max-xs:text-[15px]", center && "mx-auto max-w-[660px]", !center && "max-w-[760px]")}>{text}</p>
      )}
    </div>
  );
}