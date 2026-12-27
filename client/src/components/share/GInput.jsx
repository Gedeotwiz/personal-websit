import { forwardRef } from "react";

const GInput = forwardRef(function GInput(props, ref) {
  return <input ref={ref} {...props} />;
});

export default GInput;
