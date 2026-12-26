import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import glass from "@/data/products/glass";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Sticlă",
	description:
		"Descoperiți plăcerea de a vă decora casa cu sticlă decorativă unică, care adaugă un strop de originalitate și farmec în fiecare colț. Protejați-vă și asigurați-vă pacea cu sticlă securizată de înaltă performanță. Îmbinați funcționalitatea cu estetica și creați un mediu distinctiv și personalizat cu lucrările noastre variate din sticlă.",
	canonical: "/produse/sticla",
});

export default function SticlaPage() {
	return (
		<ProductPage title="Sticlă">
			<section className="section bg-white">
				<div className="wrap grid gap-x-12 gap-y-[52px] sm:gap-y-16 lg:grid-cols-2">
					{glass.map(({ source, title, descriptions }, index) => (
						<article
							className="grid items-start gap-5 sm:grid-cols-[248px_minmax(0,1fr)] sm:gap-7"
							key={title}
						>
							<Photo
								src={source}
								alt={title}
								sizes="(min-width: 641px) 372px, 100vw"
								className="aspect-[3/2] sm:aspect-square"
								imageClassName="[scale:1.06]"
								preload={index === 0}
								settle={index > 1}
							/>
							<div>
								<h2 className="title-3 mb-2.5 text-balance !text-2xl">{title}</h2>
								<Descriptions paragraphs={descriptions} />
							</div>
						</article>
					))}
				</div>
			</section>
		</ProductPage>
	);
}
