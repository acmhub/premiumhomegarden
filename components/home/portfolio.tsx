import Image from "next/image";
import Link from "next/link";
import LineSeparator from "@/components/ui/line-separator";
import { HiArrowLongRight } from "react-icons/hi2";

const wide = "md:col-span-6 xl:col-span-5 md:h-96";
const narrow = "md:col-span-4 xl:col-span-3 md:h-60";

const projects = [
	{ source: "/images/portfolio/11.webp", className: wide },
	{ source: "/images/portfolio/17.webp", className: wide },
	{ source: "/images/portfolio/23.webp", className: narrow },
	{ source: "/images/portfolio/51.webp", className: narrow },
	{ source: "/images/portfolio/55.webp", className: narrow },
];

export default function Portfolio() {
	return (
		<section className="relative container section-spacing">
			<h2 className="text-center">Proiecte realizate</h2>
			<LineSeparator />

			<div className="grid grid-cols-1 md:grid-cols-12 xl:grid-cols-10 gap-2">
				{projects.map(({ source, className }) => (
					<Image
						src={source}
						alt=""
						width={500}
						height={500}
						className={`col-span-1 card h-80 w-full rounded object-cover p-0 ${className}`}
						key={source}
					/>
				))}

				<Link
					href="/portofoliu"
					aria-label="Portofoliu"
					className="col-span-1 md:col-span-12 xl:col-span-1 button flex items-center justify-center bg-khaki text-white text-center rounded p-2"
				>
					<HiArrowLongRight size={32} />
				</Link>
			</div>
		</section>
	);
}
