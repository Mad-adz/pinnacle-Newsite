import { lazy } from "react";

export const Home = lazy(() => import("./Home"));
export const About = lazy(() => import("./About"));
export const Contact = lazy(() => import("./Contact"));
export const TermsAndConditions = lazy(() => import("./TermsAndConditions"));
export const PrivacyPolicy = lazy(() => import("./PrivacyPolicy"));

export const InvestmentConsulting = lazy(() =>
  import("./services/InvestmentConsulting")
);
export const LegalAssistance = lazy(() => import("./services/LegalAssistance"));
export const HomePropertyValuations = lazy(() =>
  import("./services/HomePropertyValuations")
);
export const PropertyBuyingSelling = lazy(() =>
  import("./services/PropertyBuyingSelling")
);
export const RentalAdvisoryManagement = lazy(() =>
  import("./services/RentalAdvisoryManagement")
);
export const LoanDebtResolutionServices = lazy(() =>
  import("./services/LoanDebtResolutionServices")
);
