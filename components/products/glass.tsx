import Photo from "@/components/ui/photo";

export default function Glass() {
	return (
		<section className="grid bg-white lg:grid-cols-2">
			<Photo
				src="/images/products/sticla/highlight.webp"
				alt="Sticlă Termoizolantă Termopan Tripan"
				sizes="(min-width: 1001px) 60vw, 100vw"
				className="aspect-[3/2] lg:aspect-auto lg:min-h-[520px]"
				imageClassName="object-[80%_50%]"
				quality={85}
				settle
			/>

			<div className="px-[--gutter] pb-[72px] pt-12 lg:py-[clamp(56px,6.7vw,104px)] lg:pl-[clamp(40px,5.6vw,88px)] lg:pr-[--edge]">
				<h2 className="title-2">Sticlă</h2>
				<p className="lead mb-4 mt-5">Performanța sticlei termoizolante la cea mai bună calitate</p>
				<p className="copy">
					Sticla de înaltă performanță este o componentă cheie a furnizării unui mediu construit confortabil și
					eficient din punct de vedere energetic. Pentru a realiza acest lucru, este necesară o legătură
					durabilă, optimizată termic pentru pachet de sticla termoizolantă.
				</p>
				<p className="copy">
					Distanțierele de margine calde (warm-edge/thermix) funcționează prin separarea panourilor de sticlă
					în geam dublu sau triplu și sunt fabricate din materiale cu conductivitate scăzută. Cavitatea creată
					de distanțier reduce transferul de căldură prin centrul sticlei, iar utilizarea unui distanțier de
					margine cald reduce conducția termică în zona opaca de la marginea sticlei. Prin reducerea
					transferului de căldură la îmbinarea marginii, utilizarea distanțierului de margine cald se traduce
					în economii de energie pentru clădiri, indiferent de sezon.
				</p>
			</div>
		</section>
	);
}
