import type React from "react";

const ProjectOverview: React.FC = () => {
  const frontendTools = [
    "React Hook Form",
    "Zod Validation",
    "Tailwind CSS",
    "RazorPay",
    "Google-Gemini",
    "React Query",
    "Cloudinary CDN",
  ];

  const backendTools = [
    "Zod Validation",
    "RazorPay",
    "Json Web Token (JWT)",
    "CORS",
    "Sequelize",
    "Nodemailer",
    "Docker",
  ];

  const renderTimelineSection = (title: string, tools: string[]) => (
    <div className="w-full min-w-0 rounded-xl inset-shadow-sm inset-shadow-cyan-600 bg-white/5 p-4 sm:p-5 flex flex-col items-center">
      <div className="w-full max-w-xs">
        {/* Heading */}
        <h3 className="text-xl sm:text-2xl text-left font-semibold text-orange-500 mb-3">
          {title}
        </h3>

        {/* Timeline Items */}
        <div className="flex flex-col">
          {tools.map((data, index) => (
            <div className="w-full text-left" key={index}>
              {/* Vertical Connector Bar */}
              <div className="border-l-2 border-amber-200/80 w-0.5 h-5 ml-1.25 shadow-[0_0_16px_rgba(255,200,112,1)]" />

              <div className="flex gap-3 items-center">
                {/* Glowing Bullet Point */}
                <div className="border border-pink-300 bg-pink-500/40 w-3 h-3 rounded-full shrink-0 shadow-[0_0_16px_rgba(255,0,212,1)]" />

                {/* Tool Name */}
                <span className="text-sm sm:text-base lg:text-lg font-medium wrap-break-words">
                  {data}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="w-full min-w-0">
      <h2 className="text-2xl sm:text-3xl mb-3 font-semibold text-cyan-400">
        Project Overview
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {renderTimelineSection("Frontend", frontendTools)}
        {renderTimelineSection("Backend", backendTools)}
      </div>
    </div>
  );
};

export default ProjectOverview;
