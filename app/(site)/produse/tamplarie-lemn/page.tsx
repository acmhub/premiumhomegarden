import Image from "next/image";
import Glass from "@/components/products/glass";
import Hardware from "@/components/products/hardware";
import Models from "@/components/products/models";
import ProductPage from "@/components/products/product-page";
import ProductSection from "@/components/products/product-section";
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
		<ProductPage title="Tâmplărie Lemn Stratificat">
			<section className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 section-spacing">
				<div>
					<Image
						src="/images/products/tamplarie-lemn/wood-plating.webp"
						alt="Tâmplărie Lemn Stratificat Placare Aluminiu"
						width={412}
						height={412}
						className="mx-auto object-contain"
					/>
				</div>

				<div className="space-y-8 my-auto">
					<h2>Tâmplărie din Lemn Stratificat Placată cu Aluminiu</h2>
					<p>
						Tâmplăria din lemn stratificat cu placare aluminiu reprezintă o soluție perfectă pentru cei
						care doresc să combine frumusețea și căldura lemnului cu rezistența și durabilitatea
						aluminiului. Această tâmplărie inovatoare îmbină cele mai bune caracteristici ale ambelor
						materiale, oferind un aspect estetic deosebit și proprietăți excelente de izolare termică și
						fonică.
					</p>
					<p>
						Această combinație perfectă între lemnul stratificat și aluminiu aduce multiple beneficii.
						Pe lângă aspectul estetic elegant și cald oferit de lemn, tâmplăria cu placare aluminiu
						asigură o izolare termică și fonică excelentă, contribuind la reducerea pierderilor de
						căldură și la creșterea confortului în interiorul locuinței. De asemenea, această tâmplărie
						este ușor de întreținut și rezistentă în timp, ceea ce o face o investiție durabilă și
						rentabilă pe termen lung.
					</p>
				</div>
			</section>

			<Hardware />
			<Glass />

			<ProductSection title="Culori disponibile">
				<Models
					data={woodJoineryColors}
					productName="Tâmplărie Lemn"
					grid="grid-cols-2 lg:grid-cols-4 xl:grid-cols-6"
				/>
			</ProductSection>
		</ProductPage>
	);
}
