import Image from "next/image";
import suppliers from "@/data/suppliers";

export default function Suppliers() {
	return (
		<section className="section bg-white">
			<div className="wrap">
				<h2 className="title-2 mb-[clamp(40px,4.45vw,64px)]">Lucrăm doar cu cei mai buni</h2>

				<ul className="grid grid-cols-2 items-center justify-items-center gap-x-7 gap-y-11 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-5">
					{suppliers.map(({ logo, name, isLight }) => (
						<li className="relative h-[84px] w-full max-w-[172px]" key={name}>
							<Image src={logo} alt={name} title={name} className={`object-contain ${isLight ? "brightness-[0.6]" : ""}`} fill unoptimized />
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
