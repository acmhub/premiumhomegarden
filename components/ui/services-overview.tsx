import Link from "next/link";
import services from "@/data/services";
import ServiceCard from "./service-card";

/** The six services as cards, on the homepage and the about page. */
export default function ServicesOverview({ className = "" }: { className?: string }) {
	return (
		<section className={`section bg-mist ${className}`}>
			<div className="wrap">
				<div className="section-head">
					<h2 className="title-2">Serviciile noastre</h2>
					<Link href="/servicii" className="link-more">
						Vezi mai mult
					</Link>
				</div>

				<div className="grid gap-x-8 gap-y-[60px] sm:grid-cols-2 lg:grid-cols-3">
					{services.map(({ icon, title, description }) => (
						<ServiceCard icon={icon} title={title} description={description} key={title} />
					))}
				</div>
			</div>
		</section>
	);
}
