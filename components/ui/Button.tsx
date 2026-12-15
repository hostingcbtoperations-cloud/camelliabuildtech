import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "@/components/ui/Icons";

/* -------------------------------------------------------------------------- */
/*  Adeco style Button (label + alag arrow box)                                */
/*                                                                            */
/*  variant:                                                                  */
/*   • "outline-light" — dark background pe (Hero): white border + white text  */
/*   • "outline"       — light background pe: black border + black text        */
/*   • "outline-clear" — outline jaisa (black border + text), bg transparent   */
/*   • "solid"         — black button, brand color ka arrow box                */
/*   • "brand"         — brand color ka bhara button (CTA), white arrow box fill  */
/*                                                                            */
/*  Hover animation (sab variant me):                                         */
/*   1. Text side UPAR se NEECHE fill, arrow box ka blue fill LEFT -> RIGHT     */
/*   2. Label text upar se neeche roll hota hai                                */
/*   3. Arrow RIGHT side (↗) nikal jata hai, naya arrow neeche-left se aata hai */
/*                                                                            */
/*  Use:                                                                      */
/*   <Button href="/projects">See Our Projects</Button>       (link)          */
/*   <Button type="submit" variant="brand">Send</Button>      (form button)   */
/*   <Button href="/about" variant="outline">Learn More</Button>              */
/*   <Button href="/x" iconSize={24}>Bada Arrow</Button>                      */
/* -------------------------------------------------------------------------- */

type Variant = "outline-light" | "outline" | "outline-clear" | "solid" | "brand";

/* Adeco: transition: all ease 0.3s */
const ease = "duration-300 ease-[ease] motion-reduce:transition-none";
const fillEase = "before:duration-300 before:ease-[ease] motion-reduce:before:transition-none";

/* har variant ke colors: [button, text-side fill, arrow box, arrow box fill] */
const styles: Record<Variant, { root: string; fill: string; box: string; boxFill: string }> = {
  "outline-light": {
    root: "border-white bg-transparent text-white hover:text-black focus-visible:text-black",
    fill: "before:bg-[#FAF9F6]",
    box: "border-white text-white group-hover/btn:border-brand",
    boxFill: "before:bg-brand",
  },
  outline: {
    root: "border-black bg-[#FAF9F6] text-black hover:text-white focus-visible:text-white",
    fill: "before:bg-black",
    box: "border-black text-black group-hover/btn:border-brand group-hover/btn:text-white group-focus-visible/btn:text-white",
    boxFill: "before:bg-brand",
  },
  /* outline-clear: outline jaisa (black border + black text) lekin BG TRANSPARENT —
     image / color ke upar, jahan white box nahi chahiye. Hover: text side black fill, arrow box brand */
  "outline-clear": {
    root: "border-black bg-transparent text-black hover:text-white focus-visible:text-white",
    fill: "before:bg-black",
    box: "border-black text-black group-hover/btn:border-brand group-hover/btn:text-white group-focus-visible/btn:text-white",
    boxFill: "before:bg-brand",
  },
  solid: {
    root: "border-black bg-black text-white",
    fill: "", // text side pe fill nahi
    box: "border-black bg-brand text-white group-hover/btn:text-black group-focus-visible/btn:text-black",
    boxFill: "before:bg-[#FAF9F6]",
  },
  /* brand: brand color ka bhara button (CTA "Get In Touch" jaisa),
     hover pe arrow box me white fill left se, arrow black */
  brand: {
    root: "border-brand bg-brand text-white",
    fill: "", // text side pe fill nahi
    box: "border-white/40 text-white group-hover/btn:border-white group-hover/btn:text-black group-focus-visible/btn:text-black",
    boxFill: "before:bg-[#FAF9F6]",
  },
};

/* Label: hover pe text upar se neeche roll */
function RollText({ children }: { children: string }) {
  return (
    <span className="relative inline-flex overflow-hidden leading-[1.5]">
      <span className={cn("block transition-transform group-hover/btn:translate-y-full group-focus-visible/btn:translate-y-full", ease)}>
        {children}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 block -translate-y-full transition-transform group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0",
          ease,
        )}
      >
        {children}
      </span>
    </span>
  );
}

/* Arrow: hover pe RIGHT (↗) nikal jata hai, doosra neeche-left se andar aata hai.
   Icon ki line text jitni moti (font-weight 600 ≈ 2px stroke):
   non-scaling-stroke => iconSize kuch bhi ho, line hamesha 2px. */
function RollArrow({ size, icon }: { size: number; icon?: ReactNode }) {
  return (
    <span
      style={{ "--icon": `${size}px` } as CSSProperties}
      className="relative grid size-(--icon) place-items-center overflow-hidden [&_svg]:!size-(--icon) [&_svg]:[stroke-width:2] [&_svg_*]:[stroke-width:2] [&_svg_*]:[vector-effect:non-scaling-stroke]"
    >
      <span
        className={cn(
          "grid place-items-center transition-transform",
          "group-hover/btn:translate-x-[150%] group-hover/btn:-translate-y-[150%]",
          "group-focus-visible/btn:translate-x-[150%] group-focus-visible/btn:-translate-y-[150%]",
          ease,
        )}
      >
        {icon ?? <ArrowUpRight />}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 grid -translate-x-[150%] translate-y-[150%] place-items-center transition-transform",
          "group-hover/btn:translate-x-0 group-hover/btn:translate-y-0",
          "group-focus-visible/btn:translate-x-0 group-focus-visible/btn:translate-y-0",
          ease,
        )}
      >
        {icon ?? <ArrowUpRight />}
      </span>
    </span>
  );
}

type CommonProps = {
  children: string;
  variant?: Variant;
  /** arrow icon size (px) — default 20 */
  iconSize?: number;
  /** apna icon (jaise phone) — na do to ↗ arrow */
  icon?: ReactNode;
  className?: string;
  style?: CSSProperties;
};
/** href diya -> Next.js <Link> (page pe jaane ke liye) */
type LinkButtonProps = CommonProps & Omit<ComponentProps<typeof Link>, "children" | "className" | "style">;
/** href NAHI diya -> asli <button> (form submit / onClick ke liye), jaise <Button type="submit"> */
type NativeButtonProps = CommonProps & { href?: undefined } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "children" | "className" | "style"
  >;
type ButtonProps = LinkButtonProps | NativeButtonProps;

export function Button(props: ButtonProps) {
  const { children, variant = "outline-light", iconSize = 20, className, style } = props;
  const v = styles[variant];

  const cls = cn(
    // Adeco button CSS: 16px / 600 / line-height 1.5 / -0.02em / capitalize / no underline / no shadow
    "group/btn relative isolate inline-flex items-stretch overflow-hidden rounded-none border font-['Switzer',HelveticaNeue-Light,'Helvetica_Neue',Helvetica,Arial,sans-serif] text-[16px] leading-[1.5] font-semibold tracking-[-0.02em] capitalize no-underline [text-shadow:none] cursor-pointer appearance-none transition-all focus-visible:outline-none",
    "disabled:pointer-events-none disabled:opacity-60",
    ease,
    v.root,
    className,
  );

  const inner = (
    <>
      {/* Text wala hissa: fill SIRF yahin (UPAR se NEECHE) — arrow box me white nahi aata */}
      <span
        className={cn(
          "relative isolate flex items-center overflow-hidden px-[26px] py-[15px]", // padding: 15px 26px
          !!v.fill &&
            "before:absolute before:inset-0 before:-z-1 before:-translate-y-full before:transition-transform before:content-['']",
          !!v.fill && fillEase,
          !!v.fill && v.fill,
          !!v.fill && "group-hover/btn:before:translate-y-0 group-focus-visible/btn:before:translate-y-0",
        )}
      >
        <RollText>{children}</RollText>
      </span>

      <span
        className={cn(
          "relative grid w-[54px] shrink-0 place-items-center overflow-hidden border-l transition-all",
          ease,
          v.box,
          // arrow box ka fill: LEFT se RIGHT side sweep hota hai
          "before:absolute before:inset-0 before:-translate-x-full before:transition-transform before:content-['']",
          fillEase,
          v.boxFill,
          "group-hover/btn:before:translate-x-0 group-focus-visible/btn:before:translate-x-0",
        )}
      >
        <span className="relative z-1">
          <RollArrow size={iconSize} icon={props.icon} />
        </span>
      </span>
    </>
  );

  if (props.href !== undefined) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { children: _c, variant: _v, iconSize: _i, icon: _ic, className: _cl, style: _s, ...rest } = props as LinkButtonProps;
    return (
      <Link {...rest} style={style} className={cls}>
        {inner}
      </Link>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { children: _c, variant: _v, iconSize: _i, icon: _ic, className: _cl, style: _s, href: _h, ...rest } = props as NativeButtonProps;
  return (
    <button type="button" {...rest} style={style} className={cls}>
      {inner}
    </button>
  );
}

export default Button;