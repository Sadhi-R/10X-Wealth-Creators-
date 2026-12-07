import { useState } from "react";
import { siteImages } from "../data/siteImages";

const fallbackImage = siteImages.heroBackground;

export default function CourseImage({
  src,
  alt,
  className = "",
  framed = true,
}) {
  const [imgSrc, setImgSrc] = useState(src);

  if (!framed) {
    return (
      <img
        src={imgSrc}
        alt={alt}
        onError={() => setImgSrc(fallbackImage)}
        className={`h-full w-full object-cover ${className}`}
        loading="lazy"
      />
    );
  }

  return (
    <div className={`course-image-frame group ${className}`}>
      <img
        src={imgSrc}
        alt={alt}
        onError={() => setImgSrc(fallbackImage)}
        className="course-image img-zoom"
        loading="lazy"
      />
    </div>
  );
}
