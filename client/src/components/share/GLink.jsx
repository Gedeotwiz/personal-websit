import { forwardRef } from "react";
import { Link as RouterLink } from "react-router-dom";

const GLink = forwardRef(function GLink({ to, href, ...props }, ref) {
  return to ? (
    <RouterLink ref={ref} to={to} {...props} />
  ) : (
    <a ref={ref} href={href} {...props} />
  );
});

export default GLink;
