import About from "@/components/home/about";
import Contact from "@/components/home/contact";
import Hero from "@/components/home/hero";
import HowTo from "@/components/home/how-to";
import Portfolio from "@/components/home/portfolio";
import Products from "@/components/home/products";
import Reviews from "@/components/home/reviews";
import ServicesOverview from "@/components/ui/services-overview";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	description:
		"La Premium Home & Garden Solutions, ne mândrim cu produsele noastre, serviciile superioare pentru clienți și cu atenția la detalii. Oferim produse de înaltă calitate care fac ca îngrijirea casei tale să fie rapidă, ușoară și convenabilă!",
	canonical: "/",
});

export default function HomePage() {
	return (
		<>
			<Hero />
			<ServicesOverview className="max-sm:py-20" />
			<Products />
			<About />
			<Reviews />
			<Portfolio />
			<HowTo />
			<Contact />
		</>
	);
}
