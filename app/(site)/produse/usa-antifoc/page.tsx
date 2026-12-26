import Image from "next/image";
import ProductPage from "@/components/products/product-page";
import fireDoor from "@/data/products/fire-door";
import { getImageRatio } from "@/lib/image-size";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Ușă Antifoc",
	description:
		"Ușile rezistente la foc sunt foarte importante pentru protecția ta, acestea formează o barieră în calea răspândirii focului și pot salva o mulțime de vieți. Au proprietăți care le fac să se transforme în adevărate bariere în calea focului. ",
	canonical: "/produse/usa-antifoc",
});

export default async function UsaAntifocPage() {
	const doors = await Promise.all(
		fireDoor.map(async (door) => ({ ...door, ratio: await getImageRatio(door.source) }))
	);

	return (
		<ProductPage title="Ușă Antifoc">
			<section className="section bg-white">
				<div className="wrap">
					<h2 className="title-2 mb-[clamp(40px,4.45vw,56px)]">Modele Ușă Antifoc</h2>

					{/* All the doors have the same height; the double and sliding ones are wider. */}
					<ul className="flex flex-wrap gap-x-6 gap-y-9 [--door:362px] sm:gap-x-8 sm:gap-y-14 sm:[--door:clamp(300px,37.5vw,540px)]">
						{doors.map(({ source, name, ratio }, index) => (
							<li style={{ width: `calc(var(--door) * ${ratio})` }} key={name}>
								<span className="photo mb-3.5 h-[--door]">
									<Image
										src={source}
										alt={`Ușă Antifoc ${name}`}
										sizes={`${Math.round(540 * ratio)}px`}
										loading={index < 3 ? "eager" : "lazy"}
										fill
									/>
								</span>
								<span className="block font-display text-[19px] leading-[1.3]">{name}</span>
							</li>
						))}
					</ul>
				</div>
			</section>
		</ProductPage>
	);
}
