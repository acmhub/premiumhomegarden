import Image from "next/image";

/** Row of large colour samples. */
export function Swatches({ children }: { children: React.ReactNode }) {
	return (
		<ul className="grid grid-cols-3 gap-x-3 gap-y-6 font-display !leading-[1.3] max-sm:text-base sm:gap-x-4 sm:gap-y-7 sm:text-lg lg:grid-cols-6">
			{children}
		</ul>
	);
}

export function Swatch({ source, alt, label }: { source: string; alt: string; label: string }) {
	return (
		<li>
			<span className="photo mb-3 aspect-[3/2]">
				<Image src={source} alt={alt} sizes="(min-width: 1001px) 194px, 33vw" fill />
			</span>
			{label}
		</li>
	);
}
