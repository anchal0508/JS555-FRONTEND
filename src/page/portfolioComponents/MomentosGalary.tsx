import { CircleChevronLeft, CircleChevronRight } from "lucide-react";
import type React from "react";
import { useState } from "react";

const MomentosGalary: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const imagesList = [
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893959/Ambition_Ganesh_ji_ouj4c7.png",
      title: "Ambition Institute of Technology, Varanasi",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893960/KLN_Minakshi_Mata_kgv4x5.png",
      title: "K.L.N. College of Engineering",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893960/RadhaKrishna_mkyx5t.png",
      title: "Radha Krishna Plaque",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893960/VB_s0qe5m.png",
      title: "Bhaskaracharya College of Applied Sciences (DU)",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893960/DEV_pen_Stand_t5umar.png",
      title: "DAV Institute of Engineering & Technology",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893954/DEV_Paper_waight_v4b54r.png",
      title: "DAVIET Jalandhar",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791918747/Manipal_mqlopw.png",
      title: "Manipal University Jaipur",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893953/Laughing_Buddha_wcsimg.png",
      title: "Laughing Buddha Memento",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791893953/buddha_lfgdf7.png",
      title: "Buddha Memento",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791918818/Clock_SIOM_hnsl2h.png",
      title: "Sinhgad Institute of Management, Pune",
    },
    {
      url: "https://res.cloudinary.com/yj60kujr/image/upload/v1791900088/SKIT_Jaipur_xw0rem.png",
      title: "SKIT Jaipur",
    },
  ];

  const shiftRight = () => {
    setActiveIndex((prev) => (prev < imagesList.length - 1 ? prev + 1 : 0));
  };

  const shiftLeft = () => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : imagesList.length - 1));
  };

  // Mobile Touch Swipe Support
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (diff > 40) shiftRight();
    if (diff < -40) shiftLeft();
    setTouchStartX(null);
  };

  return (
    <div
      className="relative overflow-hidden flex flex-col justify-center items-center w-full py-3 sm:py-4 text-white select-none"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-400 mb-3 sm:mb-5">
        Memento Gallery
      </h2>

      {/* Main Slider Viewport */}
      <div className="relative w-full flex justify-center items-center h-44 sm:h-52 md:h-60 perspective-[1000px]">
        {/* Slider Track */}
        <div
          className="flex items-center gap-4 sm:gap-6 transition-transform duration-500 ease-out absolute
                     [--card-w:125px] sm:[--card-w:155px] md:[--card-w:180px] lg:[--card-w:200px]
                     [--gap:1rem] sm:[--gap:1.5rem]"
          style={{
            transform: `translateX(calc(-${activeIndex} * (var(--card-w) + var(--gap))))`,
            left: "50%",
            marginLeft: `calc(-1 * (var(--card-w) / 2))`,
          }}
        >
          {imagesList.map((item, index) => {
            const isActive = activeIndex === index;
            const isNext = activeIndex + 1 === index;
            const isPrev = activeIndex - 1 === index;

            return (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className="flex justify-center items-center shrink-0 cursor-pointer
                           w-(--card-w) h-32 sm:h-40 md:h-44 lg:h-48
                           transition-all duration-500 ease-out"
                style={{
                  transform: isActive
                    ? "scale(1.2)"
                    : isNext
                    ? "scale(0.88) rotateY(-28deg)"
                    : isPrev
                    ? "scale(0.88) rotateY(28deg)"
                    : "scale(0.75)",
                  opacity: isActive ? 1 : isNext || isPrev ? 0.55 : 0.25,
                }}
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-contain rounded-xl shadow-2xl bg-slate-800/60 border border-white/15 p-1.5"
                />
              </div>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <button
          type="button"
          onClick={shiftLeft}
          aria-label="Previous Memento"
          className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100 active:scale-95 transition bg-black/60 hover:bg-black/80 p-1.5 sm:p-2 rounded-full z-20 cursor-pointer"
        >
          <CircleChevronLeft className="w-7 h-7 sm:w-9 sm:h-9 text-yellow-400" />
        </button>

        <button
          type="button"
          onClick={shiftRight}
          aria-label="Next Memento"
          className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 opacity-80 hover:opacity-100 active:scale-95 transition bg-black/60 hover:bg-black/80 p-1.5 sm:p-2 rounded-full z-20 cursor-pointer"
        >
          <CircleChevronRight className="w-7 h-7 sm:w-9 sm:h-9 text-yellow-400" />
        </button>
      </div>

      {/* Active Memento Caption & Indicator Dots */}
      <div className="mt-3 sm:mt-4 px-4 text-center">
        <p className="text-xs sm:text-sm font-medium text-amber-200/90 min-h-5">
          {imagesList[activeIndex]?.title}
        </p>

        <div className="flex justify-center items-center gap-1.5 mt-2">
          {imagesList.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeIndex === idx
                  ? "w-5 bg-yellow-400"
                  : "w-1.5 bg-white/30 hover:bg-white/60"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MomentosGalary;
