import { Download } from "lucide-react";
import React, { useState } from "react";
import { FaGithub } from "react-icons/fa";
import resume from "../../Images/Anchal_Koshta_FullStack.pdf";

const ProfileInfo: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-center text-center">
      {/* Name Heading */}
      <h1
        className="text-2xl sm:text-3xl lg:text-4xl font-bold py-3 px-4 rounded-2xl shadow-2xl shadow-orange-300/50
        sm:col-span-2 lg:col-span-1 lg:col-start-2"
      >
        Hi, I'm <br />
        <span className="text-amber-300">Anchal Koshta</span>
      </h1>

      {/* Profile Image */}
      <div
        className={`w-full max-w-sm sm:max-w-none mx-auto aspect-4/3 sm:aspect-auto sm:h-full max-h-96 rounded-2xl overflow-hidden border border-white/20 shadow-lg
        sm:col-span-1 sm:row-span-2 lg:col-start-1 lg:row-start-1 lg:row-span-3
        ${!isLoaded ? "animate-pulse bg-slate-700/50 min-h-64" : ""}`}
      >
        <img
          src="https://res.cloudinary.com/yj60kujr/image/upload/v1785158360/ProfileImage2-CsU-ri0R_pbun3i.jpg"
          alt="Anchal Koshta"
          className={`h-full w-full object-cover object-top rounded-2xl transition-opacity duration-500
          ${isLoaded ? "opacity-100" : "opacity-0"}`}
          onLoad={() => setIsLoaded(true)}
        />
      </div>

      {/* Role / Experience Subtitle */}
      <div
        className="text-sm sm:text-lg lg:text-xl font-semibold leading-snug px-2
        sm:col-span-1 sm:flex sm:justify-center sm:items-center lg:col-start-2"
      >
        Former Technical Lead & Embedded Trainer at Abcrob Technologies Private
        Limited
      </div>

      {/* Bio & Action Buttons */}
      <div
        className="bg-amber-400/20 rounded-2xl p-3 sm:p-4 border border-amber-300/20
        sm:col-span-2 lg:col-span-1 lg:col-start-2 flex flex-col justify-center items-center gap-4"
      >
        <p className="text-xs sm:text-base lg:text-lg leading-relaxed bg-amber-400/15 rounded-xl p-3">
          Now transitioning into Full-Stack Web Development. I specialize in
          building modern, scalable apps using React.js & Express.js and am
          actively seeking opportunities to contribute and grow with an IT team.
        </p>

        <div className="w-full flex flex-wrap justify-center sm:justify-evenly gap-3 items-center">
          <a
            href={resume}
            download="Anchal_Koshta_(FullStack Developer).pdf"
            className="flex-1 sm:flex-initial min-w-36"
          >
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-white/30 py-2.5 px-4 rounded-xl cursor-pointer
              transition active:translate-y-1 bg-blue-700 hover:bg-blue-600 font-semibold text-sm sm:text-base shadow-md"
            >
              <Download size={18} />
              <span>Resume</span>
            </button>
          </a>

          <a
            href="https://github.com/anchal0508/JS555-FRONTEND"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 sm:flex-initial min-w-36"
          >
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 border border-white/30 py-2.5 px-4 rounded-xl cursor-pointer
              transition active:translate-y-1 bg-orange-700 hover:bg-orange-600 font-semibold text-sm sm:text-base shadow-md"
            >
              <FaGithub size={18} />
              <span>GitHub Repo</span>
            </button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProfileInfo;
