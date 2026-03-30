import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  // const { pathname, hash } = useLocation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // useEffect(() => {
  //   if (hash === "") window.scrollTo(0, 0);
  // }, [hash, pathname]);

  return null;
};

export default ScrollToTop;
