import PolicyPage from "@/components/ui/policy-page";
import { privacyPolicy } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Politica de Confidențialitate",
	canonical: "/politica-confidentialitate",
});

export default function PrivacyPolicyPage() {
	return <PolicyPage title="Politica de Confidențialitate" sections={privacyPolicy} />;
}
