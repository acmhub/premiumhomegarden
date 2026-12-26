import Analytics from "@/components/layout/analytics";
import FloatingWidgets from "@/components/layout/floating-widgets";
import SiteFooter from "@/components/layout/site-footer";
import SiteHeader from "@/components/layout/site-header";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
	return (
		<>
			<SiteHeader />
			<main className="font-maven">{children}</main>
			<SiteFooter />
			<FloatingWidgets />
			<Analytics />
		</>
	);
}
