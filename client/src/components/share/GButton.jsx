import { forwardRef } from "react";

const GButton = forwardRef(function GButton(
  { type = "button", ...props },
  ref,
) {
  return <button ref={ref} type={type} {...props} />;
});

export default GButton;
