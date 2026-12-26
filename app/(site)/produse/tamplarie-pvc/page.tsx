import Colors from "@/components/products/colors";
import Glass from "@/components/products/glass";
import Hardware from "@/components/products/hardware";
import IntroCarousel from "@/components/products/intro-carousel";
import ProductPage from "@/components/products/product-page";
import Systems from "@/components/products/systems";
import { pvcVariants } from "@/data/products/joinery-variants";
import { pvcSystems } from "@/data/products/profiles";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Tâmplărie PVC",
	description:
		"Ferestrele noastre din PVC oferă calitate și confort în același timp. Rezistența acestui material, combinată cu izolația noastră termică de înaltă performanță, creează un mediu de viață confortabil. Alege profilele PVC oferite de noi și fereastra ta își va păstra aceeași calitate ca în prima zi, an de an.",
	canonical: "/produse/tamplarie-pvc",
});

const crops = ["object-[60%_50%]", "object-center", "object-[60%_50%]"];

export default function TamplariePVCPage() {
	return (
		<ProductPage title="Tâmplărie PVC" endsGrey>
			<IntroCarousel data={pvcVariants} crops={crops} />
			<Systems data={pvcSystems} start="K-600" />
			<Hardware />
			<Glass />
			<Colors />
		</ProductPage>
	);
}
