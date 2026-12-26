import Link from "next/link";
import Photo from "./photo";

/** Set `white` after a grey section, so that the backgrounds keep alternating. */
export default function CallToAction({ white = false }: { white?: boolean }) {
	return (
		<section className={`section ${white ? "bg-white" : "bg-mist"}`}>
			<div className="wrap grid lg:grid-cols-[5fr_7fr]">
				<div className="on-dark flex flex-col items-start justify-center bg-navy-light p-[clamp(36px,4.45vw,64px)] text-white">
					<h2 className="title-2 !text-[clamp(25px,2.1vw,30px)]">
						Proiectul tău,
						<br />
						prioritatea noastră.
					</h2>
					<p className="copy mb-8 mt-5">
						Ai un proiect în minte? Vino cu proiectul casei, afacerii, clădirii tale pentru a discuta în
						detaliu cu specialiștii noștri.
					</p>
					<Link href="/contact" className="btn btn-gold">
						Solicită o ofertă
					</Link>
				</div>

				<Photo
					src="/images/fillers/windowsdoors.webp"
					alt="Solicită ofertă de preț gratuit"
					sizes="(min-width: 1536px) 840px, (min-width: 1001px) 58vw, 100vw"
					className="aspect-[3/2] lg:aspect-auto lg:min-h-[420px]"
					imageClassName="max-lg:[scale:1.12]"
					settle
				/>
			</div>
		</section>
	);
}
