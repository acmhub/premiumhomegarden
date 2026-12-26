export default function Descriptions({ paragraphs = [] }: { paragraphs?: string[] }) {
	return paragraphs.map((paragraph) => (
		<p className="copy" key={paragraph}>
			{paragraph}
		</p>
	));
}
