import type { CustomisationCategory, ProductVariant } from "@/types";

export const rollerTypes: ProductVariant[] = [
	{
		source: "/images/products/rulou-exterior/applied.webp",
		profile: "/images/products/rulou-exterior/rulou-aplicat-transparent.webp",
		title: "Rulou Exterior Aplicat",
		descriptions: [
			"Obține o estetică modernă și o funcționalitate de încredere cu rulourile exterioare din aluminiu aplicate. Aceste rulouri combină aspectul elegant al aluminiului cu caracteristicile practice de protecție solară și termică. Fie că îți dorești o reducere a consumului de energie sau o mai mare siguranță, aceste rulouri sunt alegerea ideală pentru tine.",
		],
	},
	{
		source: "/images/products/rulou-exterior/overlapped.webp",
		profile: "/images/products/rulou-exterior/rulou-suprapus-transparent.webp",
		title: "Rulou Exterior Suprapus",
		descriptions: [
			"Sunt destinate locuințelor noi sau atunci când se dorește schimbarea tâmplăriei în totalitate deoarece se montează împreună cu tâmplăria din PVC sau aluminiu. Caseta de protecție se montează împreună cu tâmplăria în golul ferestrei, fixându-se deasupra acesteia.",
		],
	},
];

export const customisationData: CustomisationCategory[] = [
	{
		label: "Acționare",
		items: [
			{
				source: "/images/products/rulou-exterior/actionare_pamblica.webp",
				label: "Pamblică",
			},
			{
				source: "/images/products/rulou-exterior/actionare_manivela.webp",
				label: "Manivelă",
			},
			{
				source: "/images/products/rulou-exterior/actionare_cu_buton.webp",
				label: "Buton",
			},
			{
				source: "/images/products/rulou-exterior/actionare_cu_telecomanda.webp",
				label: "Telecomandă",
			},
		],
	},
	{
		label: "Casetă",
		items: [
			{
				source: "/images/products/rulou-exterior/caseta1.webp",
				label: "Casetă Teșită 45°",
			},
			{
				source: "/images/products/rulou-exterior/caseta2.webp",
				label: "Casetă Semirotundă",
			},
			{
				source: "/images/products/rulou-exterior/caseta3.webp",
				label: "Casetă Teșită 90°",
			},
		],
	},
	{
		label: "Accesorii",
		items: [
			{
				source: "/images/products/rulou-exterior/rulou-suprapus-transparent.webp",
				label: "Plasă contra Insectelor",
			},
			{
				source: "/images/products/rulou-exterior/lamela.webp",
				label: "Lamelă (39mm, 43mm, 55mm)",
			},
			{
				source: "/images/products/rulou-exterior/yala.webp",
				label: "Yală",
			},
			{
				source: "/images/products/rulou-exterior/anti-efractie.webp",
				label: "Cleme Anti-efracție",
			},
		],
	},
];
