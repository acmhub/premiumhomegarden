import CookieConsentToggle from "@/components/cookies/cookie-consent-toggle";
import PageHeading from "@/components/ui/page-heading";
import { cookiePolicy } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Politica de Cookies",
	canonical: "/politica-cookies",
});

export default function CookiePolicyPage() {
	return (
		<div className="container page-navbar-offset section-spacing">
			<PageHeading>Politica de Cookies</PageHeading>

			<div className="divide-y">
				{cookiePolicy.map(({ title, paragraphs }, index) => (
					<div className="py-8" key={title}>
						<h2 className="text-2xl mb-4">
							{index + 1}. {title}
						</h2>

						<div className="space-y-2">
							{paragraphs.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</div>
					</div>
				))}
			</div>

			<div className="text-center space-y-2.5 mt-20">
				<p>Modificați mai jos utilizarea cookie-urilor</p>
				<CookieConsentToggle />
			</div>
		</div>
	);
}
