import PageHeading from "@/components/ui/page-heading";
import { privacyPolicy } from "@/data/policies";
import { createMetadata } from "@/lib/metadata";
import type { PolicyParagraph } from "@/types";

export const metadata = createMetadata({
	title: "Politica de Confidențialitate",
	canonical: "/politica-confidentialitate",
});

function renderParagraphs(paragraphs: PolicyParagraph[]) {
	return paragraphs.map((paragraph, index) => (
		<li key={index}>
			{Array.isArray(paragraph) ? (
				<ul className="border-l-2 pl-5">{renderParagraphs(paragraph)}</ul>
			) : (
				paragraph
			)}
		</li>
	));
}

export default function PrivacyPolicyPage() {
	return (
		<div className="container page-navbar-offset section-spacing">
			<PageHeading>Politica de Confidențialitate</PageHeading>

			<div className="divide-y">
				{privacyPolicy.map(({ title, paragraphs }, index) => (
					<div className="py-8" key={title}>
						<h2 className="text-2xl mb-4">
							{index + 1}. {title}
						</h2>
						<ul className="space-y-2">{renderParagraphs(paragraphs)}</ul>
					</div>
				))}
			</div>
		</div>
	);
}
