import Image from "next/image";

const sizes = {
	header: { root: "flex items-center gap-4", emblem: 72, name: 164, tagline: 118, text: "flex flex-col gap-[7px]" },
	footer: { root: "flex flex-col gap-5", emblem: 104, name: 188, tagline: 136, text: "flex flex-col gap-2.5" },
};

/** Emblem and wordmark, beside each other in the header and stacked in the footer. */
export default function Logo({ size }: { size: keyof typeof sizes }) {
	const { root, emblem, name, tagline, text } = sizes[size];
	const loading = size === "header" ? "eager" : "lazy";

	return (
		<span className={root}>
			<Image
				src="/images/logo-emblem.svg"
				alt=""
				width={emblem}
				height={Math.round(emblem / 1.42)}
				loading={loading}
				unoptimized
			/>
			<span className={text}>
				<Image
					src="/images/logo-name.svg"
					alt=""
					width={name}
					height={Math.round(name / 11.2)}
					loading={loading}
					unoptimized
				/>
				<Image
					src="/images/logo-tagline.svg"
					alt=""
					width={tagline}
					height={Math.round(tagline / 13.68)}
					loading={loading}
					unoptimized
				/>
			</span>
		</span>
	);
}
