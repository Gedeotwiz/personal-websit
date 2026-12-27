import { forwardRef } from "react";

const GContainer = forwardRef(function GContainer(props, ref) {
  return <div ref={ref} {...props} />;
});

export default GContainer;
