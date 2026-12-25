import type React from "react";
import ContactInformation from "./portfolioComponents/ContactInformation";
import Skills from "./portfolioComponents/Skills";
import ProfileInfo from "./portfolioComponents/ProfileInfo";
import ProjectOverview from "./portfolioComponents/ProjectOverview";
import MomentosGalary from "./portfolioComponents/MomentosGalary";
import WorkshopImageGalary from "./portfolioComponents/WorkshopImageGalary";

const Portfolio: React.FC = () => {
  const gridstyle =
    "mx-auto flex flex-col gap-2 backdrop-blur-sm w-full min-w-0 p-3 sm:p-5 inset-shadow-sm inset-shadow-amber-200 rounded-2xl overflow-hidden";

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-6 overflow-x-hidden">
      <div className="w-full text-center grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-4">
        {/* Profile Info */}
        <div
          className={`
            ${gridstyle}
            md:col-span-2
            lg:col-span-4
            shadow-xl transition-all duration-500 ease-out starting:translate-y-18 starting:opacity-0
          `}
        >
          <ProfileInfo />
        </div>

        {/* Contact Information */}
        <div
          className={`
            ${gridstyle}
            items-center justify-center
            md:col-span-1
            lg:col-span-1
            shadow-xl transition-all duration-1000 ease-out starting:translate-y-18 starting:opacity-0
          `}
        >
          <ContactInformation />
        </div>

        {/* Skills */}
        <div
          className={`
            ${gridstyle}
            md:col-span-1
            lg:col-span-3
            shadow-xl transition-all duration-1000 ease-out starting:translate-y-18 starting:opacity-0
          `}
        >
          <Skills />
        </div>

        {/* Project Overview */}
        <div
          className={`
            ${gridstyle}
            md:col-span-2
            lg:col-span-4
            shadow-xl
          `}
        >
          <ProjectOverview />
        </div>

        {/* Momentos Gallery */}
        <div
          className={`
            ${gridstyle}
            min-h-48
            md:col-span-2
            lg:col-span-4
            shadow-xl
          `}
        >
          <MomentosGalary />
        </div>

        {/* Workshop Image Gallery */}
        <div
          className={`
            ${gridstyle}
            md:col-span-2
            lg:col-span-4
            shadow-xl
          `}
        >
          <WorkshopImageGalary />
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
