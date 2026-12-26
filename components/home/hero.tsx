import Image from "next/image";
import Link from "next/link";

export default function Hero() {
	return (
		<section className="hero-sky overflow-hidden text-white">
			<div className="wrap flex flex-col items-center pt-[clamp(44px,5vw,80px)] text-center">
				<h1 className="title-1 enter-1 max-w-[17em]">Cele mai bune soluții pentru casa și grădina ta</h1>

				<p className="enter-2 mt-5 max-w-[680px] text-pretty text-white/[0.88]">
					La Premium Home & Garden Solutions, ne mândrim cu produsele noastre, serviciile superioare pentru
					clienți și cu atenția la detalii. Oferim produse de înaltă calitate care fac ca îngrijirea casei tale
					să fie rapidă, ușoară și convenabilă!
				</p>

				<div className="enter-3 mt-8 flex gap-4 max-sm:w-full">
					<Link href="/produse" className="btn btn-gold max-sm:flex-1 max-[359px]:px-4">
						Produse
					</Link>
					<Link href="/servicii" className="btn btn-ghost max-sm:flex-1 max-[359px]:px-4">
						Servicii
					</Link>
				</div>
			</div>

			{/* Shows the middle of the panorama: 1920 by 395 pixels at the bottom of the 3226 by 643 original. */}
			<div className="hero-lights relative mt-[clamp(56px,5.6vw,96px)] aspect-[1920/395] overflow-hidden max-sm:-ml-[62%] max-sm:w-[230%]">
				<Image
					src="/images/fillers/landing-beta.png"
					alt=" "
					width={3226}
					height={643}
					sizes="(max-width: 640px) 260vw, 168vw"
					quality={85}
					preload
					className="absolute bottom-0 left-[-34.01%] h-auto w-[168.02%] max-w-none"
				/>
			</div>
		</section>
	);
}
