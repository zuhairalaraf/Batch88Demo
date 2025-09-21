import {
  Navbar,
  MissionSection,
  ProjectsSection,
  Testimonials,
  FeaturedOn,
  Resources,
} from "../App.js";
import homepageImage from "../assets/homepage.jpg";
import communityImage from "../assets/Community.jpg";
import eventsImage from "../assets/events.jpg";

export default function VisitorPage() {
  return (
    <div className="h-full w-screen">
      <Navbar />
      <div className="flex flex-col justify-center items-center mx-[10%]">
        {/* Mission Section */}
        <MissionSection />

        {/* Existing Sections */}
        <ProjectsSection
          header="Projects"
          para="We have completed various projects in the past. Our projects are always successful and we are proud of them."
          btnName="View Projects"
          imagePath={homepageImage}
          imageFirst={true}
        />
        <FeaturedOn />
        <ProjectsSection
          header="Events"
          para="We have completed various projects in the past. Our projects are always successful and we are proud of them."
          btnName="View Projects"
          imagePath={communityImage}
        />
        <Testimonials />
        <Resources />
      </div>
    </div>
  );
}
