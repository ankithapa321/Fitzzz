import { forwardRef } from "react";
import { Link } from "react-router-dom";

/**
 * Internal routes ("/about-us", "/contact?appliance=…") go through React Router;
 * in-page anchors ("#book"), tel: and external URLs stay plain <a>.
 */
const SmartLink = forwardRef(function SmartLink({ href = "", children, ...props }, ref) {
  if (href.startsWith("/")) {
    return (
      <Link ref={ref} to={href} {...props}>
        {children}
      </Link>
    );
  }
  const external = /^https?:\/\//.test(href);
  return (
    <a ref={ref} href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props}>
      {children}
    </a>
  );
});

export default SmartLink;
