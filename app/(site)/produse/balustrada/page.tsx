import Image from "next/image";
import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import { railingTypes, railingModels } from "@/data/products/railing";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Balustradă",
	description:
		"Nu există nici o îndoială că o balustradă oferă eleganță oricărei locuințe sau proprietăți comerciale. Oferim diferite forme de balustrade și accesorii.",
	canonical: "/produse/balustrada",
});

const [glassRailing, aluminiumRailing, perforatedRailing] = railingTypes;

export default function BalustradaPage() {
	return (
		<ProductPage title="Balustradă" endsGrey>
			<section className="section bg-white">
				<div className="wrap grid gap-x-8 gap-y-[72px] lg:grid-cols-12">
					<Photo
						src={glassRailing.source}
						alt={glassRailing.title}
						sizes="(min-width: 1288px) 710px, (min-width: 1001px) 58vw, 100vw"
						className="aspect-[3/2] lg:col-span-7"
						preload
					/>
					<div className="self-end lg:col-span-5 lg:pl-[clamp(0px,2.2vw,32px)]">
						<h2 className="title-2 mb-5">{glassRailing.title}</h2>
						<Descriptions paragraphs={glassRailing.descriptions} />
					</div>

					<div className="lg:col-span-6">
						<Photo
							src={aluminiumRailing.source}
							alt={aluminiumRailing.title}
							sizes="(min-width: 1288px) 604px, (min-width: 1001px) 50vw, 100vw"
							className="aspect-square"
							imageClassName="[scale:1.05]"
							settle
						/>
						<h2 className="title-2 mb-3.5 mt-7">{aluminiumRailing.title}</h2>
						<Descriptions paragraphs={aluminiumRailing.descriptions} />
					</div>

					<div className="lg:col-span-5 lg:col-start-8 lg:mt-24">
						<Photo
							src={perforatedRailing.source}
							alt={perforatedRailing.title}
							sizes="(min-width: 1288px) 498px, (min-width: 1001px) 42vw, 100vw"
							className="aspect-[498/640]"
							settle
						/>
						<h2 className="title-2 mb-3.5 mt-7">{perforatedRailing.title}</h2>
						<Descriptions paragraphs={perforatedRailing.descriptions} />
					</div>
				</div>
			</section>

			<section className="section bg-mist">
				<div className="wrap">
					<h2 className="title-2 mb-[clamp(40px,4.45vw,56px)]">Tipuri de Prindere</h2>
					<ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-8">
						{railingModels.map(({ source, name }) => (
							<li key={name}>
								<span className="mb-3.5 block aspect-[5/3] bg-white p-3.5 sm:p-6">
									<span className="relative block h-full">
										<Image
											src={source}
											alt={`Balustrada ${name}`}
											className="object-contain"
											fill
											unoptimized
										/>
									</span>
								</span>
								<span className="block font-display text-[17px] leading-[1.3] sm:text-xl">{name}</span>
							</li>
						))}
					</ul>
				</div>
			</section>
		</ProductPage>
	);
}
