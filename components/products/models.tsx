import Image from "next/image";
import type { ProductModel } from "@/types";

interface ModelsProps {
	data: ProductModel[];
	productName: string;
	grid?: string;
}

export default function Models({
	data,
	productName,
	grid = "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5",
}: ModelsProps) {
	return (
		<div className={`grid gap-5 gap-y-10 ${grid}`}>
			{data.map(({ source, name }) => (
				<div className="relative overflow-hidden flex flex-col justify-end space-y-2.5 px-5" key={source}>
					<Image
						src={source}
						alt={`${productName} ${name}`}
						height={496}
						width={496}
						className="max-h-80 w-full object-contain"
						unoptimized
					/>
					<p className="font-cinzel text-lg text-white text-center pb-5">{name}</p>
					<div className="absolute bottom-0 left-0 h-[33%] w-full bg-khaki rounded pointer-events-none z-[-1]" />
				</div>
			))}
		</div>
	);
}

/** Long lists scroll inside a fixed-height box, which has to be reachable by keyboard. */
export function ScrollableModels(props: ModelsProps) {
	return (
		<div className="max-h-96 overflow-y-auto" role="region" aria-label={props.productName} tabIndex={0}>
			<Models {...props} />
		</div>
	);
}
