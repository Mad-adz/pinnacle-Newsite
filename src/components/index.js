import { lazy } from "react";

export const Header = lazy(() => import("./Header"));
export const Footer = lazy(() => import("./Footer"));
export const Loader = lazy(() => import("./Loader"));

export const ScrollToTop = lazy(() => import("./ScrollToTop"));

export const MobileNav = lazy(() => import("./nav/MobileNav"));
export const DesktopNav = lazy(() => import("./nav/DesktopNav"));

export const ServiceCard = lazy(() => import("./ServiceCard"));
export const ExploreServiceCard = lazy(() => import("./ExploreServiceCard"));
export const ContactCard = lazy(() => import("./ContactCard"));

export const PanoramicBanner = lazy(() => import("./PanoramicBanner"));
