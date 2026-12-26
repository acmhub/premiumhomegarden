"use client";

import Image from "next/image";
import Modal from "@/components/ui/modal";
import ralColors from "@/data/products/ral-colors";
import { woodImitationColors } from "@/data/products/wood-colors";

export type Palette = "wood" | "ral";

interface ColorPaletteModalProps {
	palette: Palette;
	title: string;
	onClose: () => void;
}

export default function ColorPaletteModal({ palette, title, onClose }: ColorPaletteModalProps) {
	return (
		<Modal title={title} onClose={onClose}>
			<ul className="grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-x-4 gap-y-5 text-[17px] leading-[1.35]">
				{palette === "wood"
					? woodImitationColors.map(({ source, name }) => (
							<li key={name}>
								<span className="photo mb-2 aspect-[3/2]">
									<Image src={source} alt="" sizes="180px" fill />
								</span>
								{name}
							</li>
						))
					: ralColors.map(({ hex, name }) => (
							<li key={name}>
								<span
									className="mb-2 block aspect-[3/2] shadow-[inset_0_0_0_1px_rgb(35_38_58/0.08)]"
									style={{ backgroundColor: hex }}
								/>
								{name}
							</li>
						))}
			</ul>
		</Modal>
	);
}
