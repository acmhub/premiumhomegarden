import stats from "@/data/stats";
import ReviewRotator from "./review-rotator";

export default function Reviews() {
	return (
		<section className="bg-gradient-to-br from-gunmetal to-charcoal text-white mb-12 py-10">
			<div className="container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-11 gap-10">
				<div className="col-span-1 md:col-span-3 lg:col-span-4">
					<div className="h-24 flex items-center">
						<div className="relative">
							<ReviewRotator />
						</div>
					</div>
				</div>

				<div className="max-lg:hidden lg:col-span-1" />

				{stats.map(({ value, label }) => (
					<div
						className="col-span-1 lg:col-span-2 border-khaki border-[3px] border-y-transparent border-r-transparent space-y-2 py-1 my-auto pl-2.5"
						key={label}
					>
						<p className="font-cinzel text-3xl text-khaki">{value}</p>
						<p className="text-xs font-sans text-neutral-400 uppercase tracking-widest whitespace-nowrap">
							{label}
						</p>
					</div>
				))}
			</div>
		</section>
	);
}
