import Image from "next/image";
import Glass from "@/components/products/glass";
import Hardware from "@/components/products/hardware";
import ProductPage from "@/components/products/product-page";
import { Swatch, Swatches } from "@/components/products/swatches";
import { woodJoineryColors } from "@/data/products/wood-colors";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Tâmplărie Lemn Stratificat",
	description:
		"Ferestrele din lemn stratificat prezintă o eleganţă deosebită, eficienţă termică remarcabilă, şi rezistenţă la agresiunea mediului exterior, nefiind vulnerabile la razele ultraviolete şi ploaie.",
	canonical: "/produse/tamplarie-lemn",
});

export default function TamplarieLemnPage() {
	return (
		<ProductPage title="Tâmplărie Lemn Stratificat" endsGrey>
			<section className="section bg-white">
				<div className="wrap grid items-center gap-x-8 gap-y-12 lg:grid-cols-12">
					<div className="lg:col-span-5">
						<Image
							src="/images/products/tamplarie-lemn/wood-plating.webp"
							alt="Tâmplărie Lemn Stratificat Placare Aluminiu"
							width={440}
							height={540}
							className="h-auto w-full max-w-[440px]"
							preload
						/>
					</div>

					<div className="lg:col-span-6 lg:col-start-7">
						<h2 className="title-2 mb-6">Tâmplărie din Lemn Stratificat Placată cu Aluminiu</h2>
						<p className="copy">
							Tâmplăria din lemn stratificat cu placare aluminiu reprezintă o soluție perfectă pentru cei
							care doresc să combine frumusețea și căldura lemnului cu rezistența și durabilitatea
							aluminiului. Această tâmplărie inovatoare îmbină cele mai bune caracteristici ale ambelor
							materiale, oferind un aspect estetic deosebit și proprietăți excelente de izolare termică și
							fonică.
						</p>
						<p className="copy">
							Această combinație perfectă între lemnul stratificat și aluminiu aduce multiple beneficii.
							Pe lângă aspectul estetic elegant și cald oferit de lemn, tâmplăria cu placare aluminiu
							asigură o izolare termică și fonică excelentă, contribuind la reducerea pierderilor de
							căldură și la creșterea confortului în interiorul locuinței. De asemenea, această tâmplărie
							este ușor de întreținut și rezistentă în timp, ceea ce o face o investiție durabilă și
							rentabilă pe termen lung.
						</p>
					</div>
				</div>
			</section>

			<Hardware />
			<Glass />

			<section className="section bg-mist">
				<div className="wrap">
					<h2 className="title-2 mb-[clamp(40px,4.45vw,56px)]">Culori disponibile</h2>
					<Swatches>
						{woodJoineryColors.map(({ source, name }) => (
							<Swatch source={source} alt={`Tâmplărie Lemn ${name}`} label={name} key={name} />
						))}
					</Swatches>
				</div>
			</section>
		</ProductPage>
	);
}
