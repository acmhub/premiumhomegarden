import Image from "next/image";
import { woodImitationColors } from "@/data/products/wood-colors";
import ColorPaletteButtons from "./color-palette-buttons";
import { Swatch, Swatches } from "./swatches";

const highlights = [
	{ name: "Anthrazitgrau 55", label: "Gri Antracit" },
	{ name: "Golden Oak 51", label: "Stejar Auriu" },
	{ name: "Nussbaum 21", label: "Nuc" },
	{ name: "Mahagoni 26", label: "Mahon" },
	{ name: "Mooreiche 25", label: "Mooreiche / Wenge" },
];

export default function Colors() {
	return (
		<section className="section bg-mist">
			<div className="wrap">
				<div className="mb-[clamp(48px,5vw,72px)] grid items-center gap-x-8 gap-y-12 lg:grid-cols-12">
					<div className="lg:col-span-6">
						<h2 className="title-2">Culori disponibile</h2>
						<p className="lead mb-4 mt-5">Alege culorile și finisajele potrivite pentru tâmplăria ta</p>
						<p className="copy">
							Poți alege dintre alb și imitații de lemn, precum gri antracit, nuc, stejar auriu si multe
							altele, sau poți alege orice nuanță RAL pentru a obține culoarea potrivită pentru tâmplăria
							ta. Cu o gamă atât de largă de opțiuni, poți crea un aspect personalizat pentru casa ta.
						</p>

						<ColorPaletteButtons />
					</div>

					<div className="lg:col-span-5 lg:col-start-8">
						<Image
							src="/images/colors/colors-profile.png"
							alt="Paletar Tamplarie Imitatie Lemn sau RAL"
							width={273}
							height={300}
							className="ml-auto h-auto w-full max-w-[446px] mix-blend-multiply"
							unoptimized
						/>
					</div>
				</div>

				<Swatches>
					{highlights.map(({ name, label }) => {
						const color = woodImitationColors.find((color) => color.name === name);
						return color && <Swatch source={color.source} alt={name} label={label} key={name} />;
					})}
					<li>
						<span className="mb-3 flex aspect-[3/2] items-center justify-center bg-navy">
							<svg
								aria-hidden="true"
								className="stroke-gold"
								width="32"
								height="32"
								viewBox="0 0 32 32"
								fill="none"
								strokeWidth="1.5"
							>
								<path d="M16 4V28M4 16H28" />
							</svg>
						</span>
						Multe altele
					</li>
				</Swatches>
			</div>
		</section>
	);
}
