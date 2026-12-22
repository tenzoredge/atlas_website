import React from "react";

/** Stops the product name from breaking at its hyphen ("Atlas-" / "V"). */
export function KeepName({ children }: { children: string }) {
  return children.split("Atlas-V").map((part, i) => (
    <React.Fragment key={i}>
      {i > 0 ? <span className="whitespace-nowrap">Atlas-V</span> : null}
      {part}
    </React.Fragment>
  ));
}
