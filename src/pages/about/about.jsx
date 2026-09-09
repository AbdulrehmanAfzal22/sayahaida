import PPTFeatures from "../../sections/pptfeatures/pptfeatures";
import MissionVision from "../../sections/missionvision/missionvision";
import Accreditation from "../../sections/accrediation/accrediation";
import Ourstory from "../../sections/ourstory/ourstory";

function About() {
  return (
    <>
      <PPTFeatures />
      <Ourstory />
      <MissionVision />
      <Accreditation />
    </>
  );
}

export default About;