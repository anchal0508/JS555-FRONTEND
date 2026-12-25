import type React from "react";
import logo from "../Images/logo.png";
import { Link } from "react-router-dom";
import { SocialIcon } from "react-social-icons";

const Footer: React.FC = () => {
  const navlinks = [
    { title: "Portfolio", path: "/profile" },
    { title: "Expense", path: "/" },
    { title: "Report", path: "/report" },
    { title: "LogIn", path: "/login" },
    { title: "SignUp", path: "/signup" },
    { title: "Gallery", path: "/gallery" },
    { title: "Skills", path: "/skills" },
    { title: "Admin", path: "/admin-55-settings" },
  ];

  const socialMediaStyle = "hover:scale-110 transition-transform";
  const socialMediaIcons = [
    {
      url: "https://facebook.com",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      url: "https://twitter.com",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      url: "https://in.linkedin.com",
      target: "_blank",
      rel: "noopener noreferrer",
    },
    {
      url: "https://youtube.com/abcrob",
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ];

  return (
    <footer className="w-full bg-blue-950/50 backdrop-blur-sm border-t border-white/10 mt-auto overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col items-center text-center gap-6 sm:grid sm:grid-cols-3 sm:items-center">
        {/* Logo Section */}
        <div className="w-full max-w-60 sm:max-w-72 h-28 sm:h-36 mx-auto flex items-center justify-center overflow-hidden">
          <img
            className="w-full h-full object-contain"
            src={logo}
            alt="Abcrob Logo"
          />
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-2 w-full max-w-xs mx-auto text-sm sm:text-base">
          {navlinks.map((link, index) => (
            <Link
              key={index}
              to={link.path}
              className="link-style hover:text-cyan-300 transition-colors py-0.5"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Social Media Icons */}
        <div className="flex flex-wrap justify-center gap-4 sm:grid sm:grid-cols-2 sm:gap-4 w-fit mx-auto">
          {socialMediaIcons.map((icon, index) => (
            <SocialIcon
              key={index}
              url={icon.url}
              target={icon.target}
              rel={icon.rel}
              className={socialMediaStyle}
              style={{ height: 38, width: 38 }}
            />
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
