import { termsAndConditions } from "../assets/images";
import { PanoramicBanner } from "../components";

const TermsAndConditions = () => {
  return (
    <main>
      <PanoramicBanner
        bgImg={termsAndConditions}
        title={"Terms & Conditions"}
      />
    </main>
  );
};

export default TermsAndConditions;
