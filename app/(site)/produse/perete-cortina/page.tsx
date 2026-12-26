import Image from "next/image";
import Descriptions from "@/components/products/descriptions";
import ProductPage from "@/components/products/product-page";
import Photo from "@/components/ui/photo";
import curtainWallTypes from "@/data/products/curtain-wall";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Perete Cortină",
	description:
		"Pereții cortină structurali sunt realizați cu un sistem special din aluminiu ce oferă, la exterior, aspectul de sticlă continuă.",
	canonical: "/produse/perete-cortina",
});

/** In the data, `source` and `profile` hold the photo and the profile drawing in either order. */
const isProfile = (source: string) => source.includes("/pr-");

export default function PereteCortinaPage() {
	return (
		<ProductPage title="Perete Cortină">
			{curtainWallTypes.map(({ source, profile = source, title, descriptions }, index) => {
				const isImageLeft = index % 2 === 0;

				return (
					<section className={`section ${isImageLeft ? "bg-white" : "bg-mist"}`} key={title}>
						<div className="wrap grid items-center gap-x-8 gap-y-10 lg:grid-cols-12">
							{/* The photo takes four sevenths of the width, the profile three. */}
							<div
								className={`flex items-end gap-6 lg:row-start-1 lg:col-span-7 ${isImageLeft ? "" : "lg:col-start-6"}`}
							>
								{[source, profile].map((image) =>
									isProfile(image) ? (
										<div className="relative aspect-[400/457] min-w-0 flex-[3_1_0%]" key={image}>
											<Image
												src={image}
												alt={`${title}, profil`}
												className="object-contain mix-blend-multiply"
												sizes="(min-width: 1001px) 345px, 43vw"
												fill
											/>
										</div>
									) : (
										<Photo
											src={image}
											alt={title}
											sizes="(min-width: 1001px) 460px, 57vw"
											className="aspect-[4/5] min-w-0 flex-[4_1_0%]"
											preload={index === 0}
											settle={index > 0}
											key={image}
										/>
									)
								)}
							</div>

							<div
								className={`lg:row-start-1 lg:col-span-5 ${
									isImageLeft
										? "lg:col-start-8 lg:pl-[clamp(0px,2.2vw,32px)]"
										: "lg:col-start-1 lg:pr-[clamp(0px,2.2vw,32px)]"
								}`}
							>
								<h2 className="title-2 mb-6">{title}</h2>
								<Descriptions paragraphs={descriptions} />
							</div>
						</div>
					</section>
				);
			})}
		</ProductPage>
	);
}
