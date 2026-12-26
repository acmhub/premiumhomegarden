import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import insectsNet from "@/data/products/insects-net";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Plase contra Insectelor",
	description:
		"Plasele tip Plisse sunt cele mai elegante și fac parte din gama de produse Premium. Folosim un sistem inovator pe piața din România.",
	canonical: "/produse/plasa-insecte",
});

const frames = ["aspect-[0.722]", "aspect-[1.5]", "aspect-[0.75]"];

export default function PlasaInsectePage() {
	return (
		<ProductPage title="Plase contra Insectelor">
			{/* The column widths follow the photos, so that all three have the same height. */}
			<section className="section bg-white">
				<div className="wrap grid items-start gap-16 lg:grid-cols-[.722fr_1.5fr_.75fr] lg:gap-8">
					{insectsNet.map(({ source, title, descriptions }, index) => (
						<article key={title}>
							<Photo
								src={source}
								alt={title}
								sizes="(min-width: 1001px) 50vw, 100vw"
								className={`max-lg:max-h-[560px] max-lg:w-full ${frames[index]}`}
								preload={index === 0}
								settle={index > 0}
							/>
							<h2 className="title-2 mb-3.5 mt-7 !text-[clamp(24px,2.1vw,30px)]">{title}</h2>
							<div className={index === 1 ? "max-w-[34em]" : ""}>
								<Descriptions paragraphs={descriptions} />
							</div>
						</article>
					))}
				</div>
			</section>
		</ProductPage>
	);
}
