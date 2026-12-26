import Image from "next/image";
import ModelGallery from "@/components/products/model-gallery";
import ProductPage from "@/components/products/product-page";
import { panelModels, stainedModels, glassModels } from "@/data/products/ornamental-panel";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Panel Ornamental Aluminiu",
	description:
		"Ușa de la intrare determină semnificativ impresia generală a unei case și dezvăluie multe despre gustul personal. Vă oferim o gamă largă de sisteme de uși frontale în culori și modele diferite. Lasă-te surprins de numeroasele posibilități.",
	canonical: "/produse/panel-ornamental",
});

const productName = "Panel Ornamental Aluminiu";
const galleryClassName =
	"auto-cols-[38%] grid-rows-[repeat(2,auto)] gap-x-4 gap-y-6 font-display text-base !leading-[1.3] sm:auto-cols-[calc((100%-72px)/4)] sm:gap-x-6 sm:gap-y-7 sm:text-[17px] lg:gap-y-8";

export default function PanelOrnamentalPage() {
	return (
		<ProductPage title="Panel Ornamental Aluminiu">
			<section className="section bg-white">
				<div className="wrap">
					<ModelGallery
						data={panelModels}
						productName={productName}
						title="Modele Panel Ornamental"
						className={`${galleryClassName} lg:auto-cols-[calc((100%-224px)/8)] lg:gap-x-8`}
						frameClassName="mb-2.5 aspect-[136/318]"
					/>
				</div>
			</section>

			<section className="section bg-mist">
				<div className="wrap">
					<ModelGallery
						data={stainedModels}
						productName={productName}
						title="Modele Panel Ornamental"
						subtitle="cu Sticlă Sablată"
						className={`${galleryClassName} lg:auto-cols-[calc((100%-144px)/7)]`}
						frameClassName="mb-2.5 aspect-[177/318]"
					/>
				</div>
			</section>

			<section className="section bg-white">
				<div className="wrap">
					<h2 className="title-2 mb-[clamp(32px,3.4vw,48px)]">Configurații Sticlă</h2>
					<ul className="grid grid-cols-2 gap-x-4 gap-y-7 font-display text-[17px] leading-[1.3] sm:gap-x-10 sm:gap-y-12 sm:text-xl lg:grid-cols-3">
						{glassModels.map(({ source, name }) => (
							<li key={name}>
								<span className="relative mb-3.5 block aspect-[358/128]">
									<Image
										src={source}
										alt={`${productName} ${name}`}
										className="object-contain mix-blend-multiply"
										fill
										unoptimized
									/>
								</span>
								{name}
							</li>
						))}
					</ul>
				</div>
			</section>
		</ProductPage>
	);
}
