import { forwardRef } from "react";

const GText = forwardRef(function GText({ as: Text = "p", ...props }, ref) {
  return <Text ref={ref} {...props} />;
});

export default GText;
