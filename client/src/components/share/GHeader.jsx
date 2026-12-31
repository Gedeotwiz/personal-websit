import { forwardRef } from "react";

const GHeader = forwardRef(function GHeader(
  { as: Heading = "h2", ...props },
  ref,
) {
  return <Heading ref={ref} {...props} />;
});

export default GHeader;
