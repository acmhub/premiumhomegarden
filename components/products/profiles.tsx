/* eslint-disable @next/next/no-img-element -- small, pre-sized images whose width follows their height */
import Carousel from "@/components/ui/carousel";
import type { ProfileSystem } from "@/types";
import ProductSection from "./product-section";

interface ProfilesProps {
	data: ProfileSystem[];
	/** Model shown first. */
	start: string;
}

const breakpoints = {
	768: { slidesPerView: 2 },
	1024: { slidesPerView: 3 },
	1360: { slidesPerView: 4 },
};

export default function Profiles({ data, start }: ProfilesProps) {
	const startIndex = data.findIndex(({ model }) => model === start);

	return (
		<ProductSection
			title={
				<>
					<span className="text-base">Sistemele noastre pentru</span>
					<br />
					Ferestre și Uși
				</>
			}
		>
			<Carousel
				speed={300}
				initialSlide={Math.max(startIndex, 0)}
				breakpoints={breakpoints}
				slideClassName="p-2"
				slideStyle={{ height: "auto" }}
			>
				{data.map(({ id, manufacturer, model, manufacturerLogo, profileImage, specs }) => (
					<div className="card h-full space-y-5" key={id}>
						<img
							src={profileImage}
							alt={`${manufacturer} ${model}`}
							className="h-40 lg:h-60 mx-auto object-contain"
						/>
						<img src={manufacturerLogo} alt={manufacturer} className="h-8 w-16 mx-auto object-contain" />
						<h2 className="text-center text-xl">
							{manufacturer} <br />
							{model}
						</h2>

						<ul className="space-y-2.5">
							{specs.map(({ value, label }) => (
								<li key={label}>
									<p className="font-sans uppercase tracking-wider opacity-50 mb-1">{label}</p>
									<p className="bg-khaki text-white w-fit rounded-md font-cinzel text-base px-2 py-1">
										{value}
									</p>
								</li>
							))}
						</ul>
					</div>
				))}
			</Carousel>
		</ProductSection>
	);
}
