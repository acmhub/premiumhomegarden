import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/ui/call-to-action";
import LineSeparator from "@/components/ui/line-separator";
import PageHeading from "@/components/ui/page-heading";
import { productLinks } from "@/data/routes";
import services from "@/data/services";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Servicii",
	description:
		"Fiecare proiect este unic, iar noi oferim soluții personalizate pentru a satisface nevoile specifice ale clienților noștri. Vă punem la dispoziție o echipă de specialiști gata să vă ghideze pe calea celor mai bune alegeri.",
	canonical: "/servicii",
});

export default function ServicesPage() {
	return (
		<div className="container page-navbar-offset">
			<PageHeading>Servicii</PageHeading>

			{services.map(({ Icon, image, title, longDescription }, index) => (
				<div className="grid grid-cols-1 lg:grid-cols-2 section-spacing gap-5 lg:gap-10" key={title}>
					<div className="max-lg:order-last space-y-5 my-auto">
						<div className="flex items-center gap-2">
							<Icon className="h-10 w-10 bg-gunmetal text-white rounded-md p-2.5" />
							<h2>{title}</h2>
						</div>
						<p>{longDescription}</p>
					</div>

					<div className={`relative h-80 w-full ${index % 2 === 0 ? "lg:order-first" : ""}`}>
						<Image
							src={image}
							alt={title}
							className="rounded-md object-cover"
							preload={index === 0}
							fill
							unoptimized
						/>
					</div>
				</div>
			))}

			<section className="section-spacing">
				<h2 className="text-center">Produsele noastre</h2>
				<LineSeparator />
				<div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
					{productLinks.map(({ icon, label, path }) => (
						<Link href={path} className="hover:bg-black/10 rounded-md space-y-4 transition p-2.5" key={path}>
							<Image src={icon} alt={label} height={36} width={36} className="mx-auto object-contain" />
							<p className="font-cinzel text-center xl:text-lg">{label}</p>
						</Link>
					))}
				</div>
			</section>

			<CallToAction addSpacing />
		</div>
	);
}
