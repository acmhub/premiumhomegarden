import Colors from "@/components/products/colors";
import Constructive from "@/components/products/constructive";
import Glass from "@/components/products/glass";
import Hardware from "@/components/products/hardware";
import ProductPage from "@/components/products/product-page";
import Profiles from "@/components/products/profiles";
import { pvcSystems } from "@/data/products/profiles";
import { pvcVariants } from "@/data/products/joinery-variants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Tâmplărie PVC",
	description:
		"Ferestrele noastre din PVC oferă calitate și confort în același timp. Rezistența acestui material, combinată cu izolația noastră termică de înaltă performanță, creează un mediu de viață confortabil. Alege profilele PVC oferite de noi și fereastra ta își va păstra aceeași calitate ca în prima zi, an de an.",
	canonical: "/produse/tamplarie-pvc",
});

export default function TamplariePVCPage() {
	return (
		<ProductPage title="Tâmplărie PVC">
			<Constructive data={pvcVariants} />

			<Profiles data={pvcSystems} start="bluEvolution 73" />

			<Hardware />
			<Glass />
			<Colors />
		</ProductPage>
	);
}
