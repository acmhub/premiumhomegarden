import CallToAction from "@/components/ui/call-to-action";
import TitleBand from "@/components/ui/title-band";

interface ProductPageProps {
	title: string;
	/** The page's last section is grey, so the closing block goes on white. */
	endsGrey?: boolean;
	children: React.ReactNode;
}

export default function ProductPage({ title, endsGrey = false, children }: ProductPageProps) {
	return (
		<>
			<TitleBand>{title}</TitleBand>
			{children}
			<CallToAction white={endsGrey} />
		</>
	);
}
