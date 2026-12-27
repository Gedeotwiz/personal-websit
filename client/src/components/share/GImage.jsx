import { forwardRef } from "react";

const GImage = forwardRef(function GImage(props, ref) {
  return <img ref={ref} {...props} />;
});

export default GImage;
