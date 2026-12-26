import Image from "next/image";
import Link from "next/link";
import PageHeading from "@/components/ui/page-heading";
import { productLinks } from "@/data/routes";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Produse",
	description:
		"Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită produselor premium pe care le utilizăm asigurăm parteneriate de lungă durată adaptându-ne ultimelor tendințe și investind în dezvoltarea serviciilor noastre.",
	canonical: "/produse",
});

export default function ProductsPage() {
	return (
		<div className="container page-navbar-offset section-spacing">
			<PageHeading>Produse</PageHeading>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2">
				{productLinks.map(({ path, label, highlight }, index) => (
					<Link
						href={path}
						className="relative h-96 w-full rounded-md overflow-hidden lg:hover:scale-110 lg:hover:z-10 transition-all"
						key={path}
					>
						<Image
							src={highlight}
							alt={label}
							className="object-cover"
							preload={index === 0}
							fill
							unoptimized
						/>
						<p className="absolute bottom-0 left-0 bg-khaki text-white text-lg font-cinzel w-full p-2">
							{label}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
}
