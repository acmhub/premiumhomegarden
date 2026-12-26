import Link from "next/link";
import CompanyIntro from "@/components/about/company-intro";
import LineSeparator from "@/components/ui/line-separator";

export default function About() {
	return (
		<section className="relative container section-spacing">
			<h2 className="text-center">Despre noi</h2>
			<LineSeparator />

			<div className="grid grid-cols-1 lg:grid-cols-2 max-w-6xl mx-auto gap-8 lg:gap-20">
				<CompanyIntro description="Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită produselor premium pe care le utilizăm asigurăm parteneriate de lungă durată adaptându-ne ultimelor tendințe și investind în dezvoltarea serviciilor noastre.">
					<Link href="/despre-noi" className="button button-khaki w-fit">
						Mai multe detalii
					</Link>
				</CompanyIntro>
			</div>
		</section>
	);
}
