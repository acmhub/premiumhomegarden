interface Supplier {
	name: string;
	logo: string;
	/** Drawn in white, for dark backgrounds. */
	isLight?: boolean;
}

const suppliers: Supplier[] = [
	{ name: "Altest", logo: "/images/suppliers/altest-monochrome.svg" },
	{ name: "Axor", logo: "/images/suppliers/axor-monochrome.svg", isLight: true },
	{ name: "Cortizo", logo: "/images/suppliers/cortizo-monochrome.svg" },
	{ name: "Gretsch-Unitas", logo: "/images/suppliers/gu-monochrome.svg" },
	{ name: "Klass", logo: "/images/suppliers/klass-monochrome.svg" },
	{ name: "Maco Multimatic", logo: "/images/suppliers/maco-monochrome.svg" },
	{ name: "PBT Romania", logo: "/images/suppliers/pbtro-monochrome.svg" },
	{ name: "Profilco", logo: "/images/suppliers/profilco-monochrome.svg" },
	{ name: "Salamander", logo: "/images/suppliers/salamander-monochrome.svg" },
	{ name: "Vorne", logo: "/images/suppliers/vorne-monochrome.svg" },
];

export default suppliers;
