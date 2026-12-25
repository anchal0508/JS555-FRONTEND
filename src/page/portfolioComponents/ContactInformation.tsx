import { Mail, Phone } from "lucide-react";
import type React from "react";
import { FaLinkedin, FaYoutube } from "react-icons/fa";

const ContactInformation: React.FC = () => {
  return (
    <div className="w-full min-w-0 flex flex-col items-center justify-center gap-3 text-center">
      {/* Email & Phone */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
        <a
          href="mailto:anchalkoshta5@gmail.com"
          className="flex flex-col items-center justify-center gap-1 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition text-xs sm:text-sm min-w-0"
        >
          <Mail size={18} className="text-amber-300 shrink-0" />
          <span className="break-all font-medium">anchalkoshta5@gmail.com</span>
        </a>

        <a
          href="tel:+919584062121"
          className="flex flex-col items-center justify-center gap-1 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 transition text-xs sm:text-sm min-w-0"
        >
          <Phone size={18} className="text-emerald-300 shrink-0" />
          <span className="whitespace-nowrap font-medium">+91-95840-62121</span>
        </a>
      </div>

      {/* Social Links */}
      <div className="w-full grid grid-cols-2 lg:grid-cols-1 gap-2.5 mt-1">
        <a
          href="https://www.linkedin.com/in/anchalkoshta555"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-600 text-white font-bold text-sm sm:text-base shadow-md transform duration-100 active:translate-y-1"
        >
          <FaLinkedin size={18} />
          <span>LinkedIn</span>
        </a>

        <a
          href="https://www.youtube.com/abcrob"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-red-700 hover:bg-red-600 text-white font-bold text-sm sm:text-base shadow-md transform duration-100 active:translate-y-1"
        >
          <FaYoutube size={18} />
          <span>YouTube</span>
        </a>
      </div>
    </div>
  );
};

export default ContactInformation;
