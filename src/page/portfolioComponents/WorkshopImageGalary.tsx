import React, { useState } from "react";
import { Link } from "react-router-dom";

const imagesData = [
  {
    id: 0,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785256214/IMG_20180222_122114665_cw8gyk.jpg",
    alt: "Ernakulam Workshop",
    wrapperClass: "col-span-1 row-span-1 aspect-4/3 lg:aspect-auto",
    imgClass: "",
  },
  {
    id: 1,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785323685/places_ujmvys.jpg",
    alt: "Workshops and Visits in India",
    wrapperClass:
      "col-span-1 row-span-2 overflow-hidden rounded-2xl shadow-lg shadow-cyan-400/50 lg:col-span-1 lg:row-span-3 lg:row-start-1 lg:col-start-3",
    imgClass: "scale-125 -translate-y-2 rounded-3xl",
  },
  {
    id: 2,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785256247/DSC_9084_ehr5a5.jpg",
    alt: "SIOM College Workshop Inauguration",
    wrapperClass:
      "col-span-1 row-span-1 aspect-4/3 lg:aspect-auto lg:row-start-2 lg:col-start-1",
    imgClass: "",
  },
  {
    id: 3,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785256217/IMG_20200119_163400_g5njuy.jpg",
    alt: "Certificates Distribution",
    wrapperClass:
      "col-span-1 row-span-1 aspect-4/3 lg:aspect-auto lg:row-start-3 lg:col-start-1",
    imgClass: "",
  },
  {
    id: 4,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785315499/copy_of_img-20190814-wa0000_m3l0tf.jpg",
    alt: "News Paper Feature",
    wrapperClass:
      "col-span-1 row-span-1 aspect-4/3 lg:aspect-auto lg:row-start-1 lg:col-start-2",
    imgClass: "",
  },
  {
    id: 5,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785256210/IMG_20180118_094250857_lru7m1.jpg",
    alt: "IoT Presentation",
    wrapperClass:
      "col-span-1 row-span-1 aspect-4/3 lg:aspect-auto lg:row-start-2 lg:col-start-2",
    imgClass: "",
  },
  {
    id: 6,
    src: "https://res.cloudinary.com/yj60kujr/image/upload/v1785256204/IMG-20220928-WA0027_wxropb.jpg",
    alt: "PCB Designing",
    wrapperClass:
      "col-span-2 lg:col-span-1 row-span-1 aspect-video lg:aspect-auto lg:row-start-3 lg:col-start-2",
    imgClass: "",
  },
];

const WorkshopImageGalary: React.FC = () => {
  const [loadedImages, setLoadedImages] = useState<{ [key: number]: boolean }>(
    {}
  );

  const handleImageLoad = (id: number) => {
    setLoadedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="w-full min-w-0">
      <h2 className="text-xl sm:text-2xl lg:text-3xl mb-3 font-semibold text-cyan-400 px-2">
        Embedded Systems & IoT Workshops Across India
      </h2>

      <div className="grid grid-cols-2 gap-3 my-5 w-full md:w-4/5 lg:grid-cols-3 lg:w-3/5 mx-auto">
        {imagesData.map((img) => {
          const isImageLoaded = loadedImages[img.id];

          return (
            <div
              key={img.id}
              className={`${img.wrapperClass} group relative rounded-2xl overflow-hidden shadow-lg shadow-cyan-400/50
              ${!isImageLoaded ? "animate-pulse bg-slate-800 min-h-36" : ""}`}
            >
              <img
                className={`w-full h-full object-cover rounded-2xl transition-all duration-500 ${img.imgClass}
                ${isImageLoaded ? "opacity-100" : "opacity-0"}`}
                src={img.src}
                alt={img.alt}
                loading="lazy"
                onLoad={() => handleImageLoad(img.id)}
              />
            </div>
          );
        })}
      </div>

      <Link to="/gallery">
        <button
          type="button"
          className="bg-blue-900 hover:bg-blue-800 active:translate-y-0.5 px-5 py-2.5 m-2 rounded-md text-white font-medium transition cursor-pointer"
        >
          Click to view more
        </button>
      </Link>
    </div>
  );
};

export default WorkshopImageGalary;
