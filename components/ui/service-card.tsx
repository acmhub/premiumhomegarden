interface ServiceCardProps {
	icon: string;
	title: string;
	description: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
	return (
		<article className="service-card max-sm:px-7 max-sm:pb-8 max-sm:pt-[52px]">
			<span className="absolute -top-[37px] left-3.5 flex h-[72px] w-[72px] items-center justify-center rounded-full bg-mist">
				<svg
					aria-hidden="true"
					className="stroke-gold-dark"
					width="36"
					height="36"
					viewBox="0 0 32 32"
					fill="none"
					strokeWidth="1.25"
				>
					<path d={icon} />
				</svg>
			</span>
			<h3 className="title-3">{title}</h3>
			<p className="copy mt-2.5">{description}</p>
		</article>
	);
}
