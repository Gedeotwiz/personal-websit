import { forwardRef } from "react";

const GTextarea = forwardRef(function GTextarea(props, ref) {
  return <textarea ref={ref} {...props} />;
});

export default GTextarea;
