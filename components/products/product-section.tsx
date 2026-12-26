import LineSeparator from "@/components/ui/line-separator";

interface ProductSectionProps {
	title: React.ReactNode;
	children: React.ReactNode;
}

export default function ProductSection({ title, children }: ProductSectionProps) {
	return (
		<section className="section-spacing">
			<h2 className="text-center">{title}</h2>
			<LineSeparator />
			{children}
		</section>
	);
}
