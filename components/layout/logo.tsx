const sizes = {
	header: {
		root: "flex items-center gap-2.5 nav:gap-3",
		text: "flex flex-col gap-1 nav:gap-[5px]",
		// Smaller while the header shows the burger menu.
		emblem: "w-[45px] nav:w-[54px]",
		name: "w-[136px] nav:w-[156px]",
		tagline: "w-[113px] nav:w-[130px]",
	},
	footer: {
		root: "flex flex-col gap-5",
		text: "flex flex-col gap-2.5",
		emblem: "w-[104px]",
		name: "w-[216px]",
		tagline: "w-[180px]",
	},
};

interface LogoProps {
	size: keyof typeof sizes;
	/** Darker colours, for a white background. */
	onLight?: boolean;
}

/**
 * Emblem and wordmark, beside each other in the header and stacked in the footer.
 * The files are used as masks, so that the colours can follow the background.
 */
export default function Logo({ size, onLight = false }: LogoProps) {
	const { root, text, emblem, name, tagline } = sizes[size];
	const textColor = onLight ? "bg-navy" : "bg-gold-light";

	return (
		<span className={root} aria-hidden="true">
			<span className={`logo-part logo-emblem ${emblem} ${onLight ? "bg-gold-dark" : "bg-gold"}`} />
			<span className={text}>
				<span className={`logo-part logo-name ${name} ${textColor}`} />
				<span className={`logo-part logo-tagline ${tagline} ${textColor}`} />
			</span>
		</span>
	);
}
