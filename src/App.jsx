import { Suspense } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  RouterProvider,
  Route,
  Navigate,
} from "react-router-dom";
import { RootLayout } from "./layouts";
import {
  Home,
  About,
  Contact,
  TermsAndConditions,
  PrivacyPolicy,
  InvestmentConsulting,
  LegalAssistance,
  HomePropertyValuations,
  PropertyBuyingSelling,
  RentalAdvisoryManagement,
  LoanDebtResolutionServices,
} from "./pages";
import { Loader } from "./components";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route>
        <Route element={<RootLayout />}>
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />

            <Route
              path="investment-consulting"
              element={<InvestmentConsulting />}
            />
            <Route path="legal-assistance" element={<LegalAssistance />} />
            <Route
              path="home-property-valuations"
              element={<HomePropertyValuations />}
            />
            <Route
              path="property-buying-selling"
              element={<PropertyBuyingSelling />}
            />
            <Route
              path="rental-advisory-management"
              element={<RentalAdvisoryManagement />}
            />
            <Route
              path="loan-debt-resolution-services"
              element={<LoanDebtResolutionServices />}
            />

            <Route
              path="terms-and-conditions"
              element={<TermsAndConditions />}
            />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </>
  )
);
const App = () => {
  return (
    <div>
      <Suspense fallback={<Loader />}>
        <RouterProvider router={router} />
      </Suspense>
    </div>
  );
};

export default App;
