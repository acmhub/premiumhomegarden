import ContactForm from "@/components/contact/contact-form";
import ContactLinks from "@/components/contact/contact-links";
import FAQ from "@/components/contact/faq";
import SocialLinks from "@/components/contact/social-links";
import TitleBand from "@/components/ui/title-band";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
	title: "Contact",
	description:
		"Solicită o ofertă de preț, gratuit! Trimiteți-ne un mesaj folosind formularul nostru și vom reveni cu un răspuns în cel mai scurt timp posibil.",
	canonical: "/contact",
});

export default function ContactPage() {
	return (
		<>
			<TitleBand>Contactează-ne</TitleBand>

			<section className="bg-mist py-[clamp(56px,5.6vw,88px)]">
				<div className="wrap grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
					<div className="flex flex-col justify-between gap-12 bg-navy p-[clamp(28px,3.4vw,48px)] text-white max-lg:pl-[clamp(24px,6vw,48px)]">
						<div className="flex flex-col gap-6">
							<ContactLinks />
						</div>

						<div>
							<h2 className="title-3 mb-2">Urmărește-ne</h2>
							<div className="flex flex-col items-start">
								<SocialLinks className="gap-[7px] text-xl sm:gap-2.5" />
							</div>
						</div>
					</div>

					<ContactForm variant="page" />
				</div>
			</section>

			<FAQ />
		</>
	);
}
