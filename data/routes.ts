import type { NavRoute, ProductGroup } from "@/types";

export const PRODUCTS_PATH = "/produse";

export const productGroups: ProductGroup[] = [
	{
		label: "Ferestre și Uși",
		links: [
			{
				path: "/produse/tamplarie-pvc",
				label: "Tâmplărie PVC",
				highlight: "/images/products/tamplarie-pvc/highlight.webp",
			},
			{
				path: "/produse/tamplarie-aluminiu",
				label: "Tâmplărie Aluminiu",
				highlight: "/images/products/tamplarie-aluminiu/highlight.webp",
			},
			{
				path: "/produse/tamplarie-lemn",
				label: "Tâmplărie Lemn Stratificat",
				highlight: "/images/products/tamplarie-lemn/highlight.webp",
			},
			{
				path: "/produse/usa-metalica",
				label: "Ușă Metalică",
				highlight: "/images/products/usa-metalica/highlight.webp",
			},
			{
				path: "/produse/usa-antifoc",
				label: "Ușă Antifoc",
				highlight: "/images/products/usa-antifoc/highlight.webp",
			},
		],
	},
	{
		label: "Exterior",
		links: [
			{
				path: "/produse/pergola",
				label: "Pergolă",
				highlight: "/images/products/pergola/highlight.webp",
			},
			{
				path: "/produse/copertina",
				label: "Copertină",
				highlight: "/images/products/copertina/highlight.webp",
			},
			{
				path: "/produse/usa-garaj",
				label: "Ușă de Garaj",
				highlight: "/images/products/usa-garaj/highlight.webp",
			},
			{
				path: "/produse/perete-antivant",
				label: "Perete Antivânt",
				highlight: "/images/products/perete-antivant/highlight.webp",
			},
		],
	},
	{
		label: "Accesorii",
		links: [
			{
				path: "/produse/panel-ornamental",
				label: "Panel Ornamental Aluminiu",
				highlight: "/images/products/panel-ornamental/highlight.webp",
			},
			{
				path: "/produse/rulou-exterior",
				label: "Rulou Exterior Aluminiu",
				highlight: "/images/products/rulou-exterior/highlight.webp",
			},
			{
				path: "/produse/rolete-textile",
				label: "Rolete Textile",
				highlight: "/images/products/roleta-textila/highlight.webp",
			},
			{
				path: "/produse/plasa-insecte",
				label: "Plasă contra Insectelor",
				highlight: "/images/products/plasa-insecte/highlight.webp",
			},
		],
	},
	{
		label: "Sticlă",
		links: [
			{
				path: "/produse/balustrada",
				label: "Balustradă",
				highlight: "/images/products/balustrada/highlight.webp",
			},
			{
				path: "/produse/perete-cortina",
				label: "Perete Cortină",
				highlight: "/images/products/perete-cortina/highlight.webp",
			},
			{
				path: "/produse/sticla",
				label: "Sticlă",
				highlight: "/images/products/sticla/highlight.webp",
			},
		],
	},
];

export const productLinks = productGroups.flatMap((group) => group.links);

export const navRoutes: NavRoute[] = [
	{ path: "/", label: "Acasă" },
	{ path: "/despre-noi", label: "Despre noi" },
	{ path: "/servicii", label: "Servicii" },
	{ path: PRODUCTS_PATH, label: "Produse", productGroups },
	{ path: "/portofoliu", label: "Portofoliu" },
	{ path: "/contact", label: "Contact" },
];
