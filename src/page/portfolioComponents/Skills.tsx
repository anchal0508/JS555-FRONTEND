import type React from "react";
import { Link } from "react-router-dom";

const Skills: React.FC = () => {
  const skillList = [
    "Node.js",
    "React.js",
    "Python",
    "Java",
    "Embedded C",
    "C++",
    "Embedded Systems & IoT",
    "PCB Designing",
  ];

  const boxStyle =
    "h-full min-h-12 rounded-xl px-2.5 py-2.5 inset-shadow-sm inset-shadow-green-700 bg-white/5 hover:bg-white/10 transition flex justify-center items-center text-center text-xs sm:text-sm lg:text-base font-medium break-words";

  return (
    <div className="w-full min-w-0">
      <h2 className="text-2xl sm:text-3xl mb-3 font-semibold text-cyan-400">
        Skills
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
        {skillList.map((skill, index) => (
          <div key={index} className={boxStyle}>
            {skill}
          </div>
        ))}

        <Link
          to="/skills"
          className={`${boxStyle} col-span-2 sm:col-span-1 bg-amber-300/20 hover:bg-amber-300/30 text-cyan-300 font-semibold cursor-pointer active:translate-y-0.5`}
        >
          View more...
        </Link>
      </div>
    </div>
  );
};

export default Skills;
