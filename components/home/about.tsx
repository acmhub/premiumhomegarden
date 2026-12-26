import Link from "next/link";
import Photo from "@/components/ui/photo";
import strengths from "@/data/strengths";

const detailPhotos = [
	{ source: "/images/fillers/exterior.webp", alt: "", crop: "object-[40%_50%]" },
	{ source: "/images/fillers/hala1.webp", alt: "Producator Tamplarie PVC", crop: "object-[50%_70%]" },
	{ source: "/images/fillers/hala2.webp", alt: "Producator Tamplarie PVC", crop: "object-[70%_50%]" },
];

export default function About() {
	return (
		<section className="section bg-white max-sm:py-20">
			<div className="wrap grid gap-x-8 gap-y-12 lg:grid-cols-12">
				<div className="lg:col-span-5 lg:pr-10">
					<h2 className="title-2">Despre noi</h2>
					<h3 className="lead mb-3 mt-6">Îți oferim cele mai bune soluții pentru casa ta</h3>
					<p className="copy">
						Echipa noastră oferă în prezent o gamă completă de ferestre, uși și accesorii aferente. Datorită
						produselor premium pe care le utilizăm asigurăm parteneriate de lungă durată adaptându-ne ultimelor
						tendințe și investind în dezvoltarea serviciilor noastre.
					</p>

					<div className="my-10 flex flex-col gap-6">
						{strengths.map(({ title, paragraph }) => (
							<div key={title}>
								<h4 className="title-3 mb-1">{title}</h4>
								<p className="copy">{paragraph}</p>
							</div>
						))}
					</div>

					<Link href="/despre-noi" className="btn btn-navy">
						Mai multe detalii
					</Link>
				</div>

				<div className="flex flex-col gap-4 lg:col-span-7">
					<Photo
						src="/images/fillers/windowsdoors.webp"
						alt="Ferestre și uși"
						sizes="(min-width: 1536px) 825px, (min-width: 1001px) 58vw, 100vw"
						className="aspect-[3/2]"
						imageClassName="[scale:1.12]"
						settle
					/>

					<div className="grid min-h-0 flex-[1_1_200px] grid-cols-3 gap-4">
						{detailPhotos.map(({ source, alt, crop }) => (
							<Photo
								src={source}
								alt={alt}
								sizes="(min-width: 1001px) 30vw, 60vw"
								className="min-h-[200px]"
								imageClassName={crop}
								settle
								key={source}
							/>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}
