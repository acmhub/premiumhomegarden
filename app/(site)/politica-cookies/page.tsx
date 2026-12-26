import CookieConsentToggle from "@/components/cookies/cookie-consent-toggle";
import PolicyPage from "@/components/ui/policy-page";
import { cookiePolicy } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Politica de Cookies",
	canonical: "/politica-cookies",
});

export default function CookiePolicyPage() {
	return (
		<PolicyPage title="Politica de Cookies" sections={cookiePolicy}>
			<CookieConsentToggle />
		</PolicyPage>
	);
}
