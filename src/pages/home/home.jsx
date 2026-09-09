import AIFeatures from "../../sections/aifeatures/aifeatures";
import Counters from "../../sections/counters/counters";
import Coast from "../../sections/coast/coast";
import CTA from "../../sections/cta/cta";
import Testimonials from "../../sections/testimonials/testimonials";
import Pricing from "../../sections/pricing/pricing";
import Contact from "../../sections/contactpage/contactpage";
import HoldingsRegister from "../../sections/holdingsregister/holdingsregister";


const Home = () => {
  return (
    <>
      <AIFeatures />
      <Counters />
      <Coast />
      <HoldingsRegister />
      <CTA />
      <Testimonials />
      {/*<Pricing />
      <Contact />*/}
    </>
  );
}

export default Home;