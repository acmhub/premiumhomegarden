import Image from "next/image";
import suppliers from "@/data/suppliers";

export default function Suppliers() {
	return (
		<section className="section bg-white">
			<div className="wrap">
				<h2 className="title-2 mb-[clamp(40px,4.45vw,64px)]">Lucrăm doar cu cei mai buni</h2>

				<ul className="grid grid-cols-2 items-center justify-items-center gap-x-7 gap-y-11 sm:grid-cols-3 sm:gap-x-10 sm:gap-y-12 lg:grid-cols-6 lg:[&>:first-child]:justify-self-start lg:[&>:last-child]:justify-self-end">
					{suppliers.map(({ name, logo, width, height }) => (
						<li key={name}>
							<Image src={logo} alt={name} title={name} width={width} height={height} className="h-auto" unoptimized />
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
