import CompanyIntro from "@/components/about/company-intro";
import Suppliers from "@/components/about/suppliers";
import Traits from "@/components/about/traits";
import Services from "@/components/home/services";
import CallToAction from "@/components/ui/call-to-action";
import PageHeading from "@/components/ui/page-heading";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Despre noi",
	description:
		"Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită produselor premium pe care le utilizăm echipă noastră asigură parteneriate de lungă durată adaptandu-se ultimelor tendințe și investind în dezvoltarea serviciilor noastre.",
	canonical: "/despre-noi",
});

export default function AboutPage() {
	return (
		<div className="page-navbar-offset section-spacing">
			<PageHeading>Despre noi</PageHeading>

			<section className="relative container grid grid-cols-1 lg:grid-cols-2 max-w-6xl mx-auto gap-8 lg:gap-20 section-spacing">
				<CompanyIntro
					preloadImage
					description="Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită produselor premium pe care le utilizăm echipă noastră asigură parteneriate de lungă durată adaptandu-se ultimelor tendințe și investind în dezvoltarea serviciilor noastre."
				/>
			</section>
			<Traits />
			<Suppliers />
			<Services />
			<div className="container">
				<CallToAction />
			</div>
		</div>
	);
}
