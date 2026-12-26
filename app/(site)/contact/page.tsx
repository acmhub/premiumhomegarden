import ContactForm from "@/components/contact/contact-form";
import Details from "@/components/contact/details";
import FAQ from "@/components/contact/faq";
import PageHeading from "@/components/ui/page-heading";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Contact",
	description:
		"Solicită o ofertă de preț, gratuit! Trimiteți-ne un mesaj folosind formularul nostru și vom reveni cu un răspuns în cel mai scurt timp posibil.",
	canonical: "/contact",
});

export default function ContactPage() {
	return (
		<div className="container page-navbar-offset section-spacing">
			<PageHeading>Contactează-ne</PageHeading>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
				<div className="space-y-20">
					<Details />
					<FAQ />
				</div>
				<div className="my-auto">
					<ContactForm />
				</div>
			</div>
		</div>
	);
}
