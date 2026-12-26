import Colors from "@/components/products/colors";
import Glass from "@/components/products/glass";
import Hardware from "@/components/products/hardware";
import IntroCarousel from "@/components/products/intro-carousel";
import ProductPage from "@/components/products/product-page";
import Systems from "@/components/products/systems";
import { aluminiumVariants } from "@/data/products/joinery-variants";
import { aluminiumSystems } from "@/data/products/profiles";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Tâmplărie Aluminiu",
	description:
		"Ferestrele noastre din aluminiu oferă calitate și confort în același timp. Alegerea ușilor pentru locuința noastră reprezintă o decizie importantă, care se repercutează atât asupra aspectului final al locuinței, cât și asupra confortului termic.",
	canonical: "/produse/tamplarie-aluminiu",
});

const crops = ["object-[40%_50%]", "object-center", "object-[60%_50%]", "object-[30%_50%]"];

export default function TamplarieAluminiuPage() {
	return (
		<ProductPage title="Tâmplărie Aluminiu" endsGrey>
			<IntroCarousel data={aluminiumVariants} crops={crops} mirrored />
			<Systems data={aluminiumSystems} start="PR 50" dark />
			<Hardware />
			<Glass />
			<Colors />
		</ProductPage>
	);
}
