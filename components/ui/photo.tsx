import Image from "next/image";

interface PhotoProps {
	src: string;
	alt: string;
	/** The space the photo takes in the layout, for the browser to pick a file size. */
	sizes: string;
	/** Sets the size of the frame, which the photo fills. */
	className?: string;
	/** Sets the crop, such as `object-[50%_60%]`. */
	imageClassName?: string;
	/** Eases the photo from slightly enlarged to its final size as it scrolls into view. */
	settle?: boolean;
	/** Set for the photos visible as soon as the page opens. */
	preload?: boolean;
	quality?: number;
}

export default function Photo({
	src,
	alt,
	sizes,
	className = "",
	imageClassName,
	settle = false,
	preload = false,
	quality,
}: PhotoProps) {
	return (
		<figure className={`photo ${settle ? "settle" : ""} ${className}`}>
			<Image src={src} alt={alt} sizes={sizes} className={imageClassName} preload={preload} quality={quality} fill />
		</figure>
	);
}
