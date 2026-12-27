import { forwardRef, useContext } from "react";
import { Link as RouterLink } from "react-router-dom";
import PageTransitionContext from "../UI/page-transition-context.jsx";

const GLink = forwardRef(function GLink({ to, href, ...props }, ref) {
  const navigateWithTransition = useContext(PageTransitionContext);
  const handleClick = (event) => {
    props.onClick?.(event);
    if (
      event.defaultPrevented ||
      !navigateWithTransition ||
      (typeof to === "string" && to.startsWith("/#")) ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      props.target === "_blank"
    )
      return;
    event.preventDefault();
    navigateWithTransition(to);
  };

  return to ? (
    <RouterLink ref={ref} to={to} {...props} onClick={handleClick} />
  ) : (
    <a ref={ref} href={href} {...props} />
  );
});

export default GLink;
