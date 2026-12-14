import { Fragment } from "react";

/** ["Line 1", "Line 2"] ko <br/> ke saath render karta hai */
export function MultiLine({ lines }: { lines: readonly string[] }) {
  return lines.map((line, i) => (
    <Fragment key={i}>
      {line}
      {i < lines.length - 1 && <br />}
    </Fragment>
  ));
}
