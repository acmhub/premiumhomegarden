import Image from "next/image";
import { AiOutlinePlus } from "react-icons/ai";
import { woodImitationColors } from "@/data/products/wood-colors";
import ColorPaletteButtons from "./color-palette-buttons";
import ProductSection from "./product-section";

const highlights = [
	{ name: "Anthrazitgrau 55", label: "Gri Antracit" },
	{ name: "Golden Oak 51", label: "Stejar Auriu" },
	{ name: "Nussbaum 21", label: "Nuc" },
	{ name: "Mahagoni 26", label: "Mahon" },
	{ name: "Mooreiche 25", label: "Mooreiche / Wenge" },
];

export default function Colors() {
	return (
		<ProductSection title="Culori disponibile">
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20 mb-16">
				<div className="space-y-8 my-auto">
					<p className="font-cinzel text-2xl">Alege culorile și finisajele potrivite pentru tâmplăria ta</p>
					<p>
						Poți alege dintre alb și imitații de lemn, precum gri antracit, nuc, stejar auriu si multe
						altele, sau poți alege orice nuanță RAL pentru a obține culoarea potrivită pentru tâmplăria ta.
						Cu o gamă atât de largă de opțiuni, poți crea un aspect personalizat pentru casa ta.
					</p>

					<ColorPaletteButtons />
				</div>

				<div className="relative h-60 w-full max-lg:order-first">
					<Image
						src="/images/colors/colors-profile.png"
						alt="Paletar Tamplarie Imitatie Lemn sau RAL"
						className="object-contain"
						fill
						unoptimized
					/>
				</div>
			</div>

			<div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 mx-auto gap-5">
				{highlights.map(({ name, label }) => {
					const color = woodImitationColors.find((color) => color.name === name);

					return (
						color && (
							<div key={name}>
								<Image
									src={color.source}
									alt={name}
									height={216}
									width={216}
									className="h-20 w-20 rounded-full mx-auto mb-2.5 object-cover"
									unoptimized
								/>
								<p className="font-cinzel text-center text-lg">{label}</p>
							</div>
						)
					);
				})}
				<div>
					<div className="h-20 w-20 bg-khaki text-white mx-auto grid place-content-center rounded-full mb-2.5">
						<AiOutlinePlus className="h-8 w-8" />
					</div>
					<p className="font-cinzel text-center text-lg">Multe altele</p>
				</div>
			</div>
		</ProductSection>
	);
}
