import { imageSrc, imageSrcSet, type Photo } from "@/lib/images";

type HeroPictureProps = {
  photo: Photo;
  alt: string;
  sizes: string; // the width the photo is DRAWN at, which depends on the layout
};

// The largest image of the first screen: loads first and is never faded in
export function HeroPicture({ photo, alt, sizes }: HeroPictureProps) {
  return (
    <picture>
      {photo.portrait && (
        <source
          media="(max-width: 767px)"
          srcSet={imageSrc(photo.portrait.file, photo.portrait.width)}
        />
      )}
      {/* A plain <img>: with images.unoptimized, next/image writes no srcset */}
      <img
        src={imageSrc(photo.file, photo.width)}
        srcSet={imageSrcSet(photo.file, photo.widths)}
        sizes={sizes}
        width={photo.width}
        height={photo.height}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  );
}
