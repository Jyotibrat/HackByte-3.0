import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // The cube restores its own position after the outgoing gallery fades out.
    if (pathname !== "/showcase") window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
