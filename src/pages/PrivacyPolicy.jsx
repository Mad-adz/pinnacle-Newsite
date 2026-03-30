import { privacyPolicy } from "../assets/images";
import { PanoramicBanner } from "../components";

const PrivacyPolicy = () => {
  return (
    <main>
      <PanoramicBanner bgImg={privacyPolicy} title={"Privacy Policy"} />
    </main>
  );
};

export default PrivacyPolicy;
