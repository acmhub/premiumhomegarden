import Models, { ScrollableModels } from "@/components/products/models";
import ProductPage from "@/components/products/product-page";
import ProductSection from "@/components/products/product-section";
import { panelModels, stainedModels, glassModels } from "@/data/products/ornamental-panel";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Panel Ornamental Aluminiu",
	description:
		"Ușa de la intrare determină semnificativ impresia generală a unei case și dezvăluie multe despre gustul personal. Vă oferim o gamă largă de sisteme de uși frontale în culori și modele diferite. Lasă-te surprins de numeroasele posibilități.",
	canonical: "/produse/panel-ornamental",
});

export default function PanelOrnamentalPage() {
	return (
		<ProductPage title="Panel Ornamental Aluminiu">
			<ProductSection title="Modele Panel Ornamental">
				<ScrollableModels data={panelModels} productName="Panel Ornamental Aluminiu" />
			</ProductSection>

			<ProductSection
				title={
					<>
						Modele Panel Ornamental
						<br />
						<span className="text-base">cu Sticlă Sablată</span>
					</>
				}
			>
				<ScrollableModels data={stainedModels} productName="Panel Ornamental Aluminiu" />
			</ProductSection>

			<ProductSection title="Configurații Sticlă">
				<Models
					data={glassModels}
					productName="Panel Ornamental Aluminiu"
					grid="grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
				/>
			</ProductSection>
		</ProductPage>
	);
}
