import Image from "next/image";
import Gallery from "@/components/ui/gallery";
import type { ProfileSystem } from "@/types";

/** The logos have different proportions; these widths, in pixels, give them the same visual weight. */
const logoWidths: Record<string, number> = {
	Altest: 70,
	Cortizo: 124,
	Klass: 124,
	PBT: 104,
	Profilco: 88,
	Salamander: 86,
};

interface SystemsProps {
	data: ProfileSystem[];
	/** Model shown first. The ones before it move to the end. */
	start: string;
	/** White cards on navy, instead of grey cards on white. */
	dark?: boolean;
}

export default function Systems({ data, start, dark = false }: SystemsProps) {
	const startIndex = data.findIndex(({ model }) => model === start);
	const systems = [...data.slice(startIndex), ...data.slice(0, startIndex)];

	return (
		<section className={`section ${dark ? "bg-navy-light text-white" : "bg-white"}`}>
			<div className="wrap">
				<Gallery
					heading={
						<h2 className="title-2">
							Sistemele noastre pentru
							<br />
							Ferestre și Uși
						</h2>
					}
					label="Sistemele noastre pentru Ferestre și Uși"
					subject="sisteme"
					className="auto-cols-[84%] gap-x-6 sm:auto-cols-[calc((100%-24px)/2)] lg:auto-cols-[calc((100%-48px)/3)] nav:auto-cols-[calc((100%-72px)/4)]"
				>
					{systems.map(({ id, manufacturer, model, manufacturerLogo, profileImage, specs }) => (
						<article
							className={`flex flex-col px-6 pb-7 pt-8 text-ink ${dark ? "bg-white" : "bg-mist"}`}
							key={id}
						>
							<div className="relative mb-5 h-60">
								<Image
									src={profileImage}
									alt={`${manufacturer} ${model}`}
									className="object-contain mix-blend-multiply"
									sizes="280px"
									fill
								/>
							</div>

							<div className="relative h-[52px]" style={{ width: logoWidths[manufacturer] }}>
								<Image
									src={manufacturerLogo}
									alt={manufacturer}
									className="object-contain mix-blend-multiply"
									fill
									unoptimized
								/>
							</div>

							<h3 className="title-3 mb-4 mt-3.5">
								{manufacturer}
								<br />
								{model}
							</h3>

							<dl className="text-lg">
								{specs.map(({ label, value }) => (
									<div
										className={`-mx-3 flex justify-between gap-4 px-3 py-[9px] leading-[1.35] ${dark ? "odd:bg-[#f6f6f7]" : "odd:bg-white"}`}
										key={label}
									>
										<dt className="text-body">{label}</dt>
										<dd className="text-right font-medium">{value}</dd>
									</div>
								))}
							</dl>
						</article>
					))}
				</Gallery>
			</div>
		</section>
	);
}
