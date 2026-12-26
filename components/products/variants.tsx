import Image from "next/image";
import type { ProductVariant } from "@/types";

/** Alternating image and text rows. They open the page, so the first image is preloaded. */
export default function Variants({ data }: { data: ProductVariant[] }) {
	return data.map(({ source, profile, title, descriptions }, index) => (
		<div className="grid grid-cols-1 lg:grid-cols-2 section-spacing gap-5 lg:gap-10" key={title}>
			<div className="max-lg:order-last space-y-5 my-auto">
				<div className="flex items-center gap-2">
					<h2>{title}</h2>
				</div>

				{descriptions?.map((description) => (
					<p key={description}>{description}</p>
				))}
			</div>

			<div
				className={`relative h-80 my-auto w-full rounded-md overflow-hidden ${
					index % 2 === 0 ? "lg:order-first" : ""
				}`}
			>
				<Image
					src={source}
					alt={title}
					className="object-cover"
					preload={index === 0}
					fill
					unoptimized
				/>
				{profile && (
					<div
						className={`absolute bottom-0 right-0 card bg-white h-40 w-40 object-contain rounded-none max-lg:rounded-tl-md p-4 z-10
								${index % 2 !== 0 ? "lg:right-full lg:left-0 lg:rounded-tr-md" : "lg:rounded-tl-md"}`}
					>
						<Image
							src={profile}
							alt={title}
							className="absolute bottom-0 left-0 object-cover p-4"
							fill
							unoptimized
						/>
					</div>
				)}
			</div>
		</div>
	));
}
