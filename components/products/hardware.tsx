import Image from "next/image";

const openings = [
	{ label: "Deschidere Batantă", path: "M10 6H54V58H10ZM54 6L10 32L54 58" },
	{ label: "Deschidere Basculantă", path: "M10 6H54V58H10ZM10 58L32 6L54 58" },
	{ label: "Deschidere Oscilo-basculantă", path: "M10 6H54V58H10ZM54 6L10 32L54 58M10 58L32 6L54 58" },
	{ label: "Deschidere Glisantă", path: "M4 10H60V54H4ZM32 10V54M12 32H25M20 27l5 5-5 5M52 32H39M44 27l-5 5 5 5" },
];

const checkMark = "M4 12.5l5.5 5.5L20 7";
const plusSign = "M12 5V19M5 12H19";

const benefits = [
	{ label: "Mâner Secustik", mark: checkMark },
	{ label: "Piesă contra acționării greșite", mark: checkMark },
	{ label: "Batare pe Orizontală", mark: checkMark },
	{ label: "Balamale Antiflambaj", mark: checkMark },
	{ label: "Balamale 3D IQ+ (160kg)", mark: checkMark },
	{ label: "Confort termic și izolare eficientă", mark: checkMark },
	{ label: "Microventilație", mark: checkMark },
	{ label: "Multe altele", mark: plusSign },
];

export default function Hardware() {
	return (
		<section className="section bg-mist">
			<div className="wrap">
				<div className="grid items-center gap-x-8 gap-y-12 lg:grid-cols-3">
					<div>
						<h2 className="title-2 mb-6">Feronerie</h2>
						<p className="copy">
							Descoperă o gamă variată de sisteme de feronerie și deschideri de calitate superioară,
							concepute pentru a-ți îmbunătăți experiența în spațiul tău. Oferind soluții inovatoare
							pentru uși, ferestre și mobilier, sistemele noastre sunt perfect adaptate nevoilor tale.
						</p>
						<p className="copy">
							Alege fiabilitatea, securitatea și eleganța pe care le oferă feroneria noastră și
							transformă-ți locuința într-un mediu funcțional și estetic plăcut.
						</p>
					</div>

					{/* The window takes up only part of the square picture, so it is enlarged inside its frame. */}
					<div className="relative mx-auto aspect-[384/444] w-[280px] overflow-clip sm:w-[min(100%,384px)]">
						<Image
							src="/images/fillers/animated-window.gif"
							alt="Deschidere Fereastra"
							className="object-cover [scale:1.12] motion-reduce:hidden"
							fill
							unoptimized
						/>
						<Image
							src="/images/fillers/window-still.webp"
							alt="Deschidere Fereastra"
							className="hidden object-cover [scale:1.12] motion-reduce:block"
							fill
							unoptimized
						/>
					</div>

					<ul className="flex flex-col gap-5">
						{openings.map(({ label, path }) => (
							<li className="flex items-center gap-5 font-display text-xl leading-[1.3]" key={label}>
								<svg
									aria-hidden="true"
									className="flex-none stroke-gold-dark"
									width="64"
									height="64"
									viewBox="0 0 64 64"
									fill="none"
									strokeWidth="1.25"
								>
									<path d={path} />
								</svg>
								{label}
							</li>
						))}
					</ul>
				</div>

				<ul className="mt-[clamp(48px,4.45vw,64px)] grid grid-cols-2 gap-x-4 gap-y-[18px] max-sm:text-lg sm:gap-x-8 sm:gap-y-5 lg:grid-cols-4">
					{benefits.map(({ label, mark }) => (
						<li className="flex items-start gap-3 font-medium !leading-[1.4]" key={label}>
							<svg
								aria-hidden="true"
								className="mt-0.5 flex-none stroke-gold-dark"
								width="24"
								height="24"
								viewBox="0 0 24 24"
								fill="none"
								strokeWidth="1.5"
							>
								<path d={mark} />
							</svg>
							{label}
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
