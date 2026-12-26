interface TitleBandProps {
	children: React.ReactNode;
	/** Leaves room for the photos that overlap the lower part of the band. */
	tall?: boolean;
}

export default function TitleBand({ children, tall = false }: TitleBandProps) {
	return (
		<div className={`band ${tall ? "pb-[clamp(160px,17vw,240px)]" : ""}`}>
			<div className="wrap">
				<h1 className="title-1 enter-1">{children}</h1>
			</div>
		</div>
	);
}
