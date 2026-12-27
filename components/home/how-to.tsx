"use client";

import { useEffect, useRef, type CSSProperties } from "react";

const frame = ["M40 40H200V190H40Z", "M48 48H192V182H48Z", "M120 48V182"];
const sashes = ["M56 56H112V174H56Z", "M128 56H184V174H128Z"];

/** Each step completes the window drawn in the step before it. */
const steps: { text: string; solid?: string[]; dashed?: string[]; before?: React.ReactNode; after?: React.ReactNode }[] =
	[
		{
			text: "Solicită o ofertă de preț personalizată",
			dashed: ["M40 40H200V190H40Z", "M120 40V190"],
		},
		{
			text: "Analizează oferta de preț împreună cu echipa noastră",
			solid: frame,
			dashed: ["M56 56L112 115L56 174M184 56L128 115L184 174"],
		},
		{
			text: "Venim pentru măsurători și oferta finală",
			solid: [...frame, ...sashes],
			after: (
				<path
					className="step-late"
					stroke="#fff"
					d="M40 18H200M40 12V24M200 12V24M222 40V190M216 40H228M216 190H228"
				/>
			),
		},
		{
			text: "Stabilim împreună data și ora pentru montaj",
			before: (
				<path
					className="step-light"
					stroke="none"
					fill="#DCC5A0"
					d="M56 56H112V174H56ZM128 56H184V174H128Z"
				/>
			),
			solid: [...frame, ...sashes, "M30 190H210V198H30Z"],
			after: <path className="step-late" strokeWidth="2.5" d="M120 104V126" />,
		},
	];

export default function HowTo() {
	const listRef = useRef<HTMLOListElement>(null);

	useEffect(() => {
		const list = listRef.current;
		// The drawings stay as they are if the visitor already sees them, such as after a reload further down.
		if (!list || list.getBoundingClientRect().top <= window.innerHeight) return;

		list.classList.add("steps-waiting");

		const observer = new IntersectionObserver(
			([{ isIntersecting }]) => {
				if (!isIntersecting) return;
				list.classList.replace("steps-waiting", "steps-drawing");
				observer.disconnect();
			},
			{ threshold: 0.4 }
		);

		observer.observe(list);
		return () => {
			observer.disconnect();
			list.classList.remove("steps-waiting", "steps-drawing");
		};
	}, []);

	return (
		<section className="section bg-navy-light text-white max-sm:py-20">
			<div className="wrap">
				<h2 className="title-2 mb-[clamp(40px,4.45vw,64px)]">Cum comand?</h2>

				<ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-y-14 lg:grid-cols-4" ref={listRef}>
					{steps.map(({ text, solid, dashed, before, after }, index) => (
						<li
							className="max-sm:grid max-sm:grid-cols-[100px_minmax(0,1fr)] max-sm:items-center max-sm:gap-8"
							key={text}
						>
							<svg
								aria-hidden="true"
								className="h-auto w-[min(100%,212px)] overflow-visible stroke-gold sm:mb-8"
								viewBox="39 8 188 192"
								strokeWidth="1.25"
								fill="none"
								style={{ "--step": index } as CSSProperties}
							>
								{before}
								{solid?.map((path) => (
									<path className="step-line" pathLength={1} d={path} key={path} />
								))}
								{dashed?.map((path) => (
									<path className="step-late" strokeDasharray="5 5" d={path} key={path} />
								))}
								{after}
							</svg>

							<div>
								<span aria-hidden="true" className="block font-display text-3xl leading-none text-gold">
									{index + 1}
								</span>
								<span className="mt-3 block max-w-[260px] text-balance text-[21px] leading-[1.4]">{text}</span>
							</div>
						</li>
					))}
				</ol>
			</div>
		</section>
	);
}
