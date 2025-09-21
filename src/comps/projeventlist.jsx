// src/comps/projeventlist.jsx
import React from "react";
import { Navbar } from "../App";
import homepageImage from "../assets/homepage.jpg";
import communityImage from "../assets/Community.jpg";
import eventsImage from "../assets/events.jpg";

const REPORTS_URL = "https://docs.google.com/document/d/1BsBJLnQrNFEwfBB1Ygm8EJpuqpGej3N-/edit?rtpof=true";
const GALLERY_URL = "https://drive.google.com/drive/folders/1zF4kpe1vF5XCi6uK9SnYzF4B9j8kbMTl";

export default function ProjEventList() {
  return (
    <div className="bg-white min-h-screen w-screen">
      <Navbar />
      <div className="container mx-auto px-4 space-y-16 mt-12">
        <ProjectEventItem
          header="Our Projects"
          subheader="January 2025"
          para="Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec dui purus, porta quis nulla nec, scelerisque ultricies purus. Cras tempor cursus lectus at gravida. Ut sed elit varius quam tincidunt rhoncus sed eget lectus. Maecenas et nulla rhoncus, vulputate quam quis, faucibus augue."
          imagePath={homepageImage}
          imageFirst={true}
        />

        <ProjectEventItem
          header="Community Efforts"
          subheader="February 2025"
          para="Our community has delivered successful collaborations with nonprofits, building tools and organizing events that drive social good. We're proud of the lasting impact we've made together."
          imagePath={communityImage}
          imageFirst={false}
        />

        <ProjectEventItem
          header="Upcoming Events"
          subheader="March 2025"
          para="Join us at our next gathering—an evening of networking, learning, and giving back. Stay tuned for date and venue announcements!"
          imagePath={eventsImage}
          imageFirst={true}
        />
      </div>
    </div>
  );
}

const ProjectEventItem = ({ header, subheader, para, imageFirst, imagePath }) => {
  return (
    <section className="py-12 bg-white">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {imageFirst && (
          <div className="lg:w-1/2 flex justify-center">
            <img
              src={imagePath}
              alt={header}
              className="rounded-lg border-2 border-gray-200 shadow-lg max-w-full h-auto"
            />
          </div>
        )}

        <div className="lg:w-1/2 space-y-4">
          <h1 className="text-black text-4xl font-bold">{header}</h1>
          <h2 className="text-black text-xl font-semibold">{subheader}</h2>
          <p className="text-black text-lg leading-relaxed">{para}</p>
          <div className="flex flex-wrap gap-4 mt-4">
            <button className="bg-[#800000] text-white py-2 px-6 rounded-full font-bold hover:bg-[#9b0000] transition">
              CONTRIBUTE
            </button>
            <a
              href={REPORTS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#800000] text-[#800000] py-2 px-6 rounded-full font-bold hover:bg-[#800000] hover:text-white transition"
            >
              REPORTS
            </a>
            <a
              href={GALLERY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-[#800000] text-[#800000] py-2 px-6 rounded-full font-bold hover:bg-[#800000] hover:text-white transition"
            >
              GALLERY
            </a>
          </div>
        </div>

        {!imageFirst && (
          <div className="lg:w-1/2 flex justify-center">
            <img
              src={imagePath}
              alt={header}
              className="rounded-lg border-2 border-gray-200 shadow-lg max-w-full h-auto"
            />
          </div>
        )}
      </div>
    </section>
  );
};
