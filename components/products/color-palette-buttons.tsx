"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type { Palette } from "./color-palette-modal";

// Holds a few hundred colours, so it is only downloaded when a palette is opened.
const ColorPaletteModal = dynamic(() => import("./color-palette-modal"), { ssr: false });

const palettes: { palette: Palette; label: string }[] = [
	{ palette: "wood", label: "Paletar Imitație Lemn" },
	{ palette: "ral", label: "Paletar RAL" },
];

export default function ColorPaletteButtons() {
	const [openPalette, setOpenPalette] = useState<(typeof palettes)[number] | null>(null);

	return (
		<div className="flex items-center justify-center flex-wrap gap-5">
			{palettes.map((item) => (
				<button
					className="relative button button-khaki text-center text-xs font-cinzel whitespace-nowrap flex-1"
					type="button"
					aria-haspopup="dialog"
					onClick={() => setOpenPalette(item)}
					key={item.palette}
				>
					{item.label}
				</button>
			))}

			{openPalette && (
				<ColorPaletteModal
					palette={openPalette.palette}
					title={openPalette.label}
					onClose={() => setOpenPalette(null)}
				/>
			)}
		</div>
	);
}
