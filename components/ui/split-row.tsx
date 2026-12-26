import Photo from "./photo";

interface SplitRowProps {
	image: string;
	alt: string;
	/** Crop of the photo, such as `object-[50%_40%]`. */
	crop?: string;
	imageSide: "left" | "right";
	children: React.ReactNode;
	className?: string;
	preload?: boolean;
}

const contentPadding = {
	left: "lg:pl-[clamp(40px,5.6vw,88px)] lg:pr-[--edge]",
	right: "lg:pl-[--edge] lg:pr-[clamp(40px,5.6vw,88px)]",
};

/** A photo that fills one half of the window, beside text that lines up with the content column. */
export default function SplitRow({
	image,
	alt,
	crop,
	imageSide,
	children,
	className = "",
	preload = false,
}: SplitRowProps) {
	return (
		<article className={`grid lg:grid-cols-2 ${className}`}>
			<Photo
				src={image}
				alt={alt}
				sizes="(min-width: 1001px) 50vw, 100vw"
				className={`aspect-[3/2] lg:aspect-auto ${imageSide === "right" ? "lg:order-2" : ""}`}
				imageClassName={crop}
				quality={85}
				preload={preload}
				settle={!preload}
			/>
			<div
				className={`flex flex-col justify-center px-[--gutter] pb-[52px] pt-8 sm:pb-14 sm:pt-10 lg:py-[clamp(48px,5vw,72px)] ${contentPadding[imageSide]}`}
			>
				{children}
			</div>
		</article>
	);
}
