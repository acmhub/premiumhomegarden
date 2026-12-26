import CallToAction from "@/components/ui/call-to-action";
import PageHeading from "@/components/ui/page-heading";

interface ProductPageProps {
	title: string;
	children: React.ReactNode;
}

export default function ProductPage({ title, children }: ProductPageProps) {
	return (
		<>
			<div className="page-navbar-offset section-spacing">
				<PageHeading>{title}</PageHeading>
			</div>

			<div className="container section-spacing">
				{children}
				<CallToAction addSpacing />
			</div>
		</>
	);
}
