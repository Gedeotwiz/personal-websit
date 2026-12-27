import { forwardRef } from "react";

const GSection = forwardRef(function GSection(props, ref) {
  return <section ref={ref} {...props} />;
});

export default GSection;
