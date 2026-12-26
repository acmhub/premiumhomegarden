interface Supplier {
	name: string;
	logo: string;
	/** Drawn size, which evens out the visual weight of the logos. */
	width: number;
	height: number;
}

const suppliers: Supplier[] = [
	{ name: "Salamander", logo: "/images/suppliers/salamander-monochrome.svg", width: 172, height: 99 },
	{ name: "Maco Multimatic", logo: "/images/suppliers/maco-monochrome.svg", width: 96, height: 112 },
	{ name: "Profilco", logo: "/images/suppliers/profilco-monochrome.svg", width: 140, height: 72 },
	{ name: "Cortizo", logo: "/images/suppliers/cortizo-monochrome.svg", width: 176, height: 44 },
	{ name: "Gretsch-Unitas", logo: "/images/suppliers/gu-monochrome.svg", width: 124, height: 88 },
	{ name: "PBT Romania", logo: "/images/suppliers/pbtro-monochrome.svg", width: 168, height: 88 },
];

export default suppliers;
