import Image from "next/image";
import PageHeading from "@/components/ui/page-heading";
import portfolio from "@/data/portfolio";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Portofoliu",
	description:
		"Fiecare proiect este unic, iar noi oferim soluții personalizate pentru a satisface nevoile specifice ale clienților noștri. Produsele noastre reflectă standarde înalte de calitate și durabilitate, garantând satisfacția clienților.",
	canonical: "/portofoliu",
});

export default function PortfolioPage() {
	return (
		<div className="page-navbar-offset section-spacing">
			<PageHeading>Portofoliu</PageHeading>

			<div className="columns-2 md:columns-3 lg:columns-5 xl:col-span-6 gap-2 space-y-2 px-5">
				{portfolio.map(({ source, alt }, index) => (
					<Image
						src={source}
						alt={alt}
						className="rounded-md object-cover"
						width={512}
						height={512}
						preload={index === 0}
						key={source}
					/>
				))}
			</div>
		</div>
	);
}
