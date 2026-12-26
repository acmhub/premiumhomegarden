import Suppliers from "@/components/about/suppliers";
import Traits from "@/components/about/traits";
import CallToAction from "@/components/ui/call-to-action";
import Photo from "@/components/ui/photo";
import ServicesOverview from "@/components/ui/services-overview";
import strengths from "@/data/strengths";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Despre noi",
	description:
		"Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită produselor premium pe care le utilizăm, echipa noastră asigură parteneriate de lungă durată adaptându-se ultimelor tendințe și investind în dezvoltarea serviciilor noastre.",
	canonical: "/despre-noi",
});

export default function AboutPage() {
	return (
		<>
			{/* The photo hangs 180px over the white section that follows. */}
			<div className="band bg-[linear-gradient(theme(colors.navy.DEFAULT)_calc(100%-180px),#fff_calc(100%-180px))] pb-0">
				<div className="wrap">
					<div className="grid items-end gap-x-8 gap-y-5 lg:grid-cols-12">
						<h1 className="title-1 enter-1 lg:col-span-5">Despre noi</h1>
						<p className="lead enter-2 text-gold-light lg:col-span-6 lg:col-start-7">
							Îți oferim cele mai bune soluții pentru casa ta
						</p>
					</div>

					<Photo
						src="/images/fillers/windowsdoors.webp"
						alt="Ferestre și uși"
						sizes="(min-width: 1288px) 1240px, 100vw"
						className="mt-[clamp(40px,4.45vw,64px)] aspect-[1240/560]"
						imageClassName="object-[50%_58%]"
						quality={85}
						preload
					/>
				</div>
			</div>

			<section className="section bg-white pt-[clamp(56px,5.6vw,88px)]">
				<div className="wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
					<div className="flex flex-col gap-10 lg:col-span-5">
						<p className="text-pretty text-[21px]">
							Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente.
							Datorită produselor premium pe care le utilizăm, echipa noastră asigură parteneriate de lungă
							durată adaptându-se ultimelor tendințe și investind în dezvoltarea serviciilor noastre.
						</p>

						<div className="flex flex-col gap-6">
							{strengths.map(({ title, paragraph }) => (
								<div key={title}>
									<h2 className="title-3 mb-1">{title}</h2>
									<p className="copy">{paragraph}</p>
								</div>
							))}
						</div>
					</div>

					<div className="grid grid-cols-2 gap-6 lg:col-span-6 lg:col-start-7">
						<Photo
							src="/images/fillers/hala2.webp"
							alt="Producător Tâmplărie PVC"
							sizes="(min-width: 1001px) 292px, 50vw"
							className="aspect-[3/4]"
							settle
						/>
						<Photo
							src="/images/fillers/hala1.webp"
							alt="Producător Tâmplărie PVC"
							sizes="(min-width: 1001px) 292px, 50vw"
							className="mt-16 aspect-[3/4]"
							settle
						/>
					</div>
				</div>
			</section>

			<Traits />
			<Suppliers />
			<ServicesOverview />
			<CallToAction white />
		</>
	);
}
