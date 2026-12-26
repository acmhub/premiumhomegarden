import Image from "next/image";
import Link from "next/link";

interface ProjectLinkProps {
	source: string;
	alt: string;
	/** Size and place of the photo in the grid. */
	className: string;
	crop?: string;
	sizes: string;
}

function ProjectLink({ source, alt, className, crop, sizes }: ProjectLinkProps) {
	return (
		<Link href="/portofoliu" className={`photo photo-link ${className}`}>
			<Image src={`/images/portfolio/${source}`} alt={alt} sizes={sizes} className={crop} fill />
		</Link>
	);
}

const half = "col-span-1 max-lg:order-2 max-lg:aspect-[3/4] lg:col-span-5";
const narrowSizes = "(min-width: 1536px) 586px, (min-width: 1001px) 42vw, 50vw";
const wideSizes = "(min-width: 1536px) 825px, (min-width: 1001px) 58vw, 100vw";

export default function Portfolio() {
	return (
		<section className="section bg-white max-sm:py-20">
			<div className="wrap">
				<div className="section-head">
					<h2 className="title-2">Proiecte realizate</h2>
					<Link href="/portofoliu" className="link-more">
						Portofoliu
					</Link>
				</div>

				<div className="grid grid-cols-2 gap-[clamp(8px,1.7vw,24px)] lg:grid-cols-12">
					<ProjectLink
						source="1.webp"
						alt="Bloc de locuințe cu balcoane închise cu tâmplărie"
						className={`${half} lg:h-[672px]`}
						crop="object-[60%_60%]"
						sizes={narrowSizes}
					/>

					<div className="col-span-2 grid grid-rows-[auto_minmax(0,1fr)] gap-[inherit] lg:col-span-7">
						<ProjectLink
							source="35.webp"
							alt="Vilă cu tâmplărie maro și balustradă metalică la balcon"
							className="aspect-[768/432]"
							crop="object-[50%_11%]"
							sizes={wideSizes}
						/>
						<ProjectLink
							source="9.webp"
							alt="Pavilion închis cu pereți de sticlă, cu alee pavată prin grădină"
							className="max-lg:aspect-[768/310]"
							crop="object-[50%_44%]"
							sizes={wideSizes}
						/>
					</div>

					<ProjectLink
						source="34.webp"
						alt="Ușă de intrare cu geam, lângă o plantă cățărătoare"
						className="col-span-2 max-lg:order-1 max-lg:aspect-[3/2] lg:col-span-7 lg:h-[368px]"
						crop="object-[50%_8.5%] max-lg:origin-[60%_0%] max-lg:[scale:1.24]"
						sizes={wideSizes}
					/>
					<ProjectLink
						source="3.webp"
						alt="Bloc turn cu ferestre și balustrade la fiecare etaj"
						className={`${half} lg:h-[368px]`}
						crop="object-[50%_24.5%] max-lg:origin-[50%_20%] max-lg:[scale:1.36]"
						sizes={narrowSizes}
					/>
				</div>
			</div>
		</section>
	);
}
