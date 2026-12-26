import Link from "next/link";
import CallToAction from "@/components/ui/call-to-action";
import SplitRow from "@/components/ui/split-row";
import TitleBand from "@/components/ui/title-band";
import productDrawings from "@/data/product-drawings";
import { productLinks } from "@/data/routes";
import services from "@/data/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Servicii",
	description:
		"Fiecare proiect este unic, iar noi oferim soluții personalizate pentru a satisface nevoile specifice ale clienților noștri. Vă punem la dispoziție o echipă de specialiști gata să vă ghideze pe calea celor mai bune alegeri.",
	canonical: "/servicii",
});

/** Crop of each photo, in the order of the services. */
const crops = [
	"object-[50%_40%]",
	"object-center",
	"object-center",
	"object-[30%_50%]",
	"object-[60%_60%]",
	"object-[50%_40%]",
];

export default function ServicesPage() {
	return (
		<>
			<TitleBand>Servicii</TitleBand>

			<section className="bg-white">
				{services.map(({ image, title, longDescription }, index) => (
					<SplitRow
						image={image}
						alt={title}
						crop={crops[index]}
						imageSide={index % 2 === 0 ? "left" : "right"}
						className="min-h-0 even:bg-mist lg:min-h-[clamp(420px,36vw,560px)]"
						preload={index === 0}
						key={title}
					>
						<h2 className="title-2">{title}</h2>
						<p className="copy mt-4">{longDescription}</p>
					</SplitRow>
				))}
			</section>

			<section className="section bg-navy-light text-white">
				<div className="wrap">
					<h2 className="title-2 mb-[clamp(40px,4.45vw,64px)]">Produsele noastre</h2>

					<div className="grid gap-x-8 sm:grid-cols-2 sm:gap-y-2 lg:grid-cols-4">
						{productLinks.map(({ path, label }) => (
							<Link
								href={path}
								className="flex min-h-16 items-center gap-4 font-display text-lg leading-tight transition-colors duration-[250ms] hover:text-gold-light lg:min-h-[84px]"
								key={path}
							>
								<svg
									aria-hidden="true"
									className="flex-none stroke-gold"
									width="64"
									height="64"
									viewBox="0 0 400 400"
									fill="none"
								>
									<path d={productDrawings[path].outline} strokeWidth="5" />
								</svg>
								{label}
							</Link>
						))}
					</div>
				</div>
			</section>

			<CallToAction />
		</>
	);
}
