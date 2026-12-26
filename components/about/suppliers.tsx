import Image from "next/image";
import suppliers from "@/data/suppliers";

export default function Suppliers() {
	return (
		<section className="bg-gunmetal section-spacing py-8">
			<div className="text-white px-5 lg:px-10">
				<h2 className="text-2xl text-center mb-8">Lucrăm doar cu cei mai buni</h2>

				<div className="grid grid-cols-2 md:grid-cols-5 xl:grid-cols-10 gap-10">
					{suppliers.map(({ logo, name }) => (
						<div className="relative block h-8 w-20 m-auto" key={name}>
							<Image src={logo} alt={name} title={name} className="object-contain" fill unoptimized />
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
