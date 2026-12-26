import Photo from "@/components/ui/photo";

const traits = [
	{
		title: "Misiunea noastră",
		paragraph:
			"este aceea de a oferi servicii de încredere prin ofertare corectă, calitate pentru lucrariile efectuate, promptitudine în abordarea fiecărei solicitări, utilizând materiale conforme cu cele mai înalte standarde.",
	},
	{
		title: "Viziunea noastră",
		paragraph:
			"este aceea de a se diferentia de multitudinea de societati concurente, oferind calitate si respectând cerințele clienților noștri!",
	},
	{
		title: "Valorile",
		paragraph:
			"cu care dorim să vă câștigăm încrederea sunt orientarea către client, oferirea de sfaturi și soluții tehnice și fidelizarea clienților existenți.",
	},
];

export default function Traits() {
	return (
		<section className="grid bg-navy-light text-white lg:grid-cols-2">
			<Photo
				src="/images/fillers/exterior.webp"
				alt=""
				sizes="(min-width: 1001px) 60vw, 100vw"
				className="aspect-[3/2] lg:aspect-auto lg:min-h-[420px]"
				imageClassName="object-[40%_50%]"
				quality={85}
				settle
			/>

			<div className="flex flex-col gap-9 px-[--gutter] py-[clamp(64px,6.7vw,104px)] lg:pl-[clamp(40px,5.6vw,80px)] lg:pr-[--edge]">
				{traits.map(({ title, paragraph }) => (
					<div key={title}>
						<h2 className="title-3 !text-[25px] text-gold-light">{title}</h2>
						<p className="mt-1.5 text-pretty text-white/[0.86]">{paragraph}</p>
					</div>
				))}
			</div>
		</section>
	);
}
