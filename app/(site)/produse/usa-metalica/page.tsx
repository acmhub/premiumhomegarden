import Image from "next/image";
import ProductPage from "@/components/products/product-page";
import metalicDoors from "@/data/products/metalic-doors";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Ușă Metalică",
	description:
		"Ușile noastre metalice sunt concepute pentru a oferi o protecție maximă împotriva intruziunilor și a condițiilor meteorologice dure. Fie că sunteți în căutarea unor uși pentru exterior sau pentru interior, vă punem la dispoziție produse care combină rezistența și durabilitatea metalului cu designul elegant și funcționalitatea. ",
	canonical: "/produse/usa-metalica",
});

const benefits = [
	"Toc din profil de aluminiu cu rupere termică, ranforsat cu lemn",
	"Izolație",
	"Tăblie din oțel",
	"Prag termic din aluminiu",
	"Geam cvadruplu stratificat cu protecție termică (opțional sticlă de siguranță laminată)",
];

const colors = [
	{ name: "Alb", className: "bg-white" },
	{ name: "Gri Antracit", className: "bg-[#212b39] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.28)]" },
];

const heatTransfer = [
	{ value: "0,68 W/m²K", label: "fără sticlă" },
	{ value: "0,78 W/m²K", label: "cu sticlă" },
];

export default function UsaMetalicaPage() {
	return (
		<ProductPage title="Ușă Metalică" endsGrey>
			<section className="section bg-white">
				<div className="wrap grid items-center gap-x-8 gap-y-12 lg:grid-cols-12">
					{/* The numbers match the ones drawn on the picture. */}
					<ol className="flex flex-col gap-7 lg:col-span-6">
						{benefits.map((benefit, index) => (
							<li className="grid grid-cols-[72px_minmax(0,1fr)] items-baseline" key={benefit}>
								<span className="font-display text-[26px] leading-none text-gold-dark">0{index + 1}</span>
								<span className="text-balance text-[23px] leading-[1.4]">{benefit}</span>
							</li>
						))}
					</ol>

					<div className="max-lg:order-first lg:col-span-5 lg:col-start-8">
						<Image
							src="/images/products/usa-metalica/profile.webp"
							alt="Profil Ușă Metalică"
							width={437}
							height={568}
							className="mx-auto h-auto w-full max-w-[437px]"
							preload
						/>
					</div>
				</div>
			</section>

			<section className="bg-navy-light py-[clamp(56px,5.6vw,80px)] text-white">
				<div className="wrap grid gap-x-8 gap-y-12 lg:grid-cols-2">
					<div>
						<h2 className="title-2 mb-7 !text-[clamp(24px,2.1vw,30px)]">Culori disponibile</h2>
						<ul className="flex gap-6">
							{colors.map(({ name, className }) => (
								<li className="flex-[0_1_200px]" key={name}>
									<span className={`mb-3 block h-28 ${className}`} />
									<span className="block font-display text-lg leading-[1.3]">{name}</span>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h2 className="title-2 mb-7 !text-[clamp(24px,2.1vw,30px)]">Coeficient de Transfer Termic</h2>
						<ul className="flex flex-wrap gap-x-14 gap-y-6">
							{heatTransfer.map(({ value, label }) => (
								<li key={label}>
									<span className="block whitespace-nowrap font-display text-[clamp(32px,3.05vw,44px)] leading-[1.15] text-gold">
										{value}
									</span>
									<span className="mt-2 block text-xl text-white/[0.86]">{label}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<section className="section bg-mist">
				<div className="wrap">
					<h2 className="title-2 mb-[clamp(40px,4.45vw,56px)]">Modele Ușă Metalică</h2>
					<ul className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8 sm:gap-y-12 lg:grid-cols-5">
						{metalicDoors.map(({ source, name }) => (
							<li key={name}>
								<span className="photo mb-3.5 aspect-[300/568]">
									<Image
										src={source}
										alt={`Ușă Metalică ${name}`}
										sizes="(min-width: 1001px) 224px, (min-width: 641px) 33vw, 50vw"
										fill
									/>
								</span>
								<span className="block font-display text-lg leading-[1.3]">{name}</span>
							</li>
						))}
					</ul>
				</div>
			</section>
		</ProductPage>
	);
}
