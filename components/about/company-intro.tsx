import Image from "next/image";
import { FaMedal } from "react-icons/fa6";
import { GiPriceTag } from "react-icons/gi";
import { HiLightBulb } from "react-icons/hi";

const strengths = [
	{
		Icon: HiLightBulb,
		title: "Soluții personalizate",
		paragraph:
			"Fiecare proiect este unic, iar noi oferim soluții personalizate pentru a satisface nevoile specifice ale clienților noștri.",
	},
	{
		Icon: FaMedal,
		title: "Calitate superioară",
		paragraph:
			"Produsele noastre reflectă standarde înalte de calitate și durabilitate, garantând satisfacția clienților.",
	},
	{
		Icon: GiPriceTag,
		title: "Prețuri competitve",
		paragraph: "Ne străduim să oferim produse de înaltă calitate la prețuri competitive pe piață.",
	},
];

interface CompanyIntroProps {
	description: string;
	/** Set when the collage is visible as soon as the page opens. */
	preloadImage?: boolean;
	/** Shown under the list of strengths. */
	children?: React.ReactNode;
}

/** Photo collage and company strengths, as the two columns of the parent grid. */
export default function CompanyIntro({ description, preloadImage = false, children }: CompanyIntroProps) {
	return (
		<>
			<div className="flex flex-wrap">
				<div className="w-full lg:w-1/2 mx-auto px-2">
					<div className="relative h-60 lg:mb-6">
						<Image
							src="/images/fillers/windowsdoors.webp"
							alt="Ferestre si usi"
							className="object-cover rounded-md"
							sizes="(min-width: 1024px) 360px, 100vw"
							quality={85}
							preload={preloadImage}
							fill
						/>
					</div>
					<div className="relative h-60 max-lg:hidden">
						<Image
							src="/images/fillers/hala2.webp"
							alt="Producator Tamplarie PVC"
							className="object-cover rounded-md"
							fill
							unoptimized
						/>
					</div>
				</div>
				<div className="lg:w-1/2 w-full px-2 mt-10 max-lg:hidden">
					<div className="relative h-60 lg:mb-6">
						<Image
							src="/images/fillers/hala1.webp"
							alt="Producator Tamplarie PVC"
							className="object-cover rounded-md"
							fill
							unoptimized
						/>
					</div>
					<div className="relative h-60">
						<Image
							src="/images/fillers/exterior.webp"
							alt=""
							className="object-cover rounded-md"
							fill
							unoptimized
						/>
					</div>
				</div>
			</div>

			<div className="space-y-4 my-auto">
				<p className="font-cinzel text-2xl">Îți oferim cele mai bune soluții pentru casa ta</p>

				<p>{description}</p>

				<ul className="space-y-4 py-5">
					{strengths.map(({ Icon, title, paragraph }) => (
						<li className="flex gap-4" key={title}>
							<Icon className="bg-khaki text-white h-10 w-10 shrink-0 rounded-md p-2 mt-1" />

							<div>
								<p className="font-cinzel text-lg">{title}</p>
								<p>{paragraph}</p>
							</div>
						</li>
					))}
				</ul>

				{children}
			</div>
		</>
	);
}
