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

function Swatch({ name, children }: { name: string; children: React.ReactNode }) {
	return (
		<div>
			{children}
			<p className="bg-white text-sm max-sm:w-full max-sm:text-center px-2 py-1">{name}</p>
		</div>
	);
}

export default function ColorPaletteModal({ palette, title, onClose }: ColorPaletteModalProps) {
	return (
		<Modal title={title} onClose={onClose}>
			<div className="grid grid-cols-2 lg:grid-cols-4 gap-2 bg-neutral-100 p-2">
				{palette === "wood"
					? woodImitationColors.map(({ source, name }) => (
							<Swatch name={name} key={name}>
								<div className="relative h-40 w-full">
									<Image
										src={source}
										alt={name}
										width={256}
										height={256}
										className="h-full w-full"
										unoptimized
									/>
								</div>
							</Swatch>
						))
					: ralColors.map(({ hex, name }) => (
							<Swatch name={name} key={name}>
								<div className="relative h-40 w-full" style={{ backgroundColor: hex }} />
							</Swatch>
						))}
			</div>
		</Modal>
	);
}
