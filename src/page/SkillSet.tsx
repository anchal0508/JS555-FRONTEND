import type React from "react";

const SkillSet: React.FC = () => {
  const videoLink = [
    "uae_Mq9z5WQ",
    "r1uax1IpxUo",
    "n05rqcQ9vJo",
    "pV6miVz1WF8",
    "0XqgKZrzya8",
    "tVEdRTbYstk",
    "aDrHpzYKKDw",
    "rXzcfDCRVPA",
    "5SuFMkWo2mk",
    "WN5nZF8HXAw",
    "_yuOYaPe33w",
    "HsDQ9JcZ7WM",
    "BpRAYU28k44",
    "JPegjQYqq3Q",
    "8y5L1vrockI",
    "nQ3M1dHgwhM",
    "C1isUgf1IgA",
    "LksPqkpLN8k",
    "xifAzQ2Uno0",
    "A4fhCxknPXE", // 8051 Microcontroller delay
    "WxA9ei-Vrn4",
    "15ICQ71knKw",
    "DaGzDdLMtyE",
  ];

  const currentSkills = [
    "Node.js",
    "Express.js",
    "React.js",
    "MongoDB",
    "SQL",
    "MySQL",
    "PostgreSQL",
    "NoSQL",
    "Java",
  ];

  const archivedSkills = [
    "Embedded Systems (Using Raspberry-PI, Arduino, AVR, ARM, 8051 & PIC Microcontroller)",
    "PCB Designing",
    "IoT Workshops across India (Wi-Fi module)",
    "PHP",
    "Python",
    "C and Embedded C",
    "C++",
    "Embroidery Designing",
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-4 space-y-8 overflow-x-hidden">
      {/* Current Skills */}
      <section className="rounded-2xl overflow-hidden border border-white/20 bg-slate-900/30 backdrop-blur-sm shadow-lg">
        <h2 className="text-center w-full bg-amber-600 py-2 px-3 text-xl sm:text-2xl font-bold text-white">
          Current Skills
        </h2>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {currentSkills.map((skill, index) => (
            <div
              key={index}
              className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-sm sm:text-base font-medium"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-600/80 text-xs font-bold shrink-0">
                {index + 1}
              </span>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Archived Skills */}
      <section className="rounded-2xl overflow-hidden border border-white/20 bg-slate-900/30 backdrop-blur-sm shadow-lg">
        <h2 className="text-center w-full bg-amber-600 py-2 px-3 text-xl sm:text-2xl font-bold text-white">
          Archived Skills
        </h2>
        <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {archivedSkills.map((skill, index) => (
            <div
              key={index}
              className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm sm:text-base font-medium"
            >
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-600/80 text-xs font-bold shrink-0 mt-0.5">
                {index + 1}
              </span>
              <span className="break-words">{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Videos of Previous Work */}
      <section className="rounded-2xl overflow-hidden border border-white/20 bg-slate-900/30 backdrop-blur-sm shadow-lg">
        <h2 className="text-center w-full bg-amber-600 py-2 px-3 text-xl sm:text-2xl font-bold text-white">
          Videos of Previous Work
        </h2>
        <div className="p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {videoLink.map((id, index) => (
            <div
              key={id}
              className="w-full aspect-video rounded-xl overflow-hidden border border-white/20 bg-black/50 shadow-md"
            >
              <iframe
                loading="lazy"
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${id}`}
                title={`Abcrob Project Video ${index + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default SkillSet;
