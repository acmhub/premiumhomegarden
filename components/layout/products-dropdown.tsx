import Link from "next/link";
import { productLinks, PRODUCTS_PATH } from "@/data/routes";

interface ProductsDropdownProps {
	id: string;
	onNavigate: () => void;
}

export default function ProductsDropdown({ id, onNavigate }: ProductsDropdownProps) {
	return (
		<div className="panel-drop absolute inset-x-0 top-[88px] hidden bg-ink nav:block" id={id}>
			<div className="wrap pb-10 pt-7">
				<Link
					href={PRODUCTS_PATH}
					className="link-light inline-block py-2 font-display text-[22px] leading-[1.3]"
					onClick={onNavigate}
				>
					Produse
				</Link>

				<div className="grid grid-cols-4 gap-x-8 pt-2">
					{productLinks.map(({ path, label }) => (
						<Link
							href={path}
							className="link-light py-2.5 text-lg text-white/[0.82]"
							onClick={onNavigate}
							key={path}
						>
							{label}
						</Link>
					))}
				</div>
			</div>
		</div>
	);
}
