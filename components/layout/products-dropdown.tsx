"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import type { ProductGroup } from "@/types";

interface ProductsDropdownProps {
	groups: ProductGroup[];
	isOpen: boolean;
}

const fadeUp = {
	initial: { opacity: 0, y: 10 },
	animate: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: -10 },
};

export default function ProductsDropdown({ groups, isOpen }: ProductsDropdownProps) {
	return (
		<AnimatePresence mode="wait">
			{isOpen && (
				<m.div
					className="
						lg:fixed lg:top-full lg:left-1/2 lg:-translate-x-1/2 lg:card p-0 lg:p-0 lg:rounded-t-none
						bg-white text-black lg:border lg:border-zinc-300
						grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 max-w-max w-full overflow-hidden
					"
					initial={{ height: 0, opacity: 0 }}
					animate={{ height: "auto", opacity: 1 }}
					exit={{ height: 0, opacity: 0 }}
					transition={{ duration: 0.2, staggerChildren: 0.5 }}
					id="dropdown-menu"
				>
					{groups.map(({ label, links }) => (
						<m.div className="p-5 lg:px-8" key={label} {...fadeUp}>
							<p className="text-lg border-[3px] border-khaki border-y-transparent border-r-transparent mb-5 pl-2.5">
								{label}
							</p>

							<m.ul
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								exit={{ opacity: 0 }}
								transition={{ duration: 0.5 }}
								className="space-y-1"
							>
								{links.map((link, index) => (
									<m.li
										key={link.path}
										{...fadeUp}
										transition={{
											duration: 0.4,
											delay: index * 0.25,
											type: "spring",
											restSpeed: 0.5,
										}}
									>
										<Link href={link.path} className="dropdown-link">
											<div className="relative shrink-0 h-6 w-6">
												<Image
													src={link.icon}
													alt={link.label}
													className="object-contain"
													loading="eager"
													fill
													unoptimized
												/>
											</div>

											<p className="text-sm">{link.label}</p>
										</Link>
									</m.li>
								))}
							</m.ul>
						</m.div>
					))}
				</m.div>
			)}
		</AnimatePresence>
	);
}
