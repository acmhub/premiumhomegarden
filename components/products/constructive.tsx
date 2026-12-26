import Image from "next/image";
import Carousel from "@/components/ui/carousel";
import type { ProductVariant } from "@/types";

export default function Constructive({ data }: { data: ProductVariant[] }) {
	return (
		<section className="relative section-spacing">
			<Carousel speed={450} autoplayDelay={7500}>
				{data.map(({ source, title, descriptions }, index) => (
					<div className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0" key={title}>
						<div className="space-y-4 lg:bg-khaki lg:text-white lg:p-10 lg:flex lg:flex-col lg:justify-center">
							<h2>{title}</h2>
							{descriptions?.map((description) => (
								<p key={description}>{description}</p>
							))}
						</div>

						<div className="relative max-lg:order-first h-96">
							<Image
								src={source}
								alt={title}
								className="object-cover"
								sizes="(min-width: 1024px) 50vw, 100vw"
								quality={85}
								preload={index === 0}
								fill
							/>
						</div>
					</div>
				))}
			</Carousel>
		</section>
	);
}
