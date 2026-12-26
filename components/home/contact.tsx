import ContactForm from "@/components/contact/contact-form";
import ContactLinks from "@/components/contact/contact-links";
import SocialLinks from "@/components/contact/social-links";
import Photo from "@/components/ui/photo";

export default function Contact() {
	return (
		<section className="section bg-mist max-sm:py-20">
			<div className="wrap">
				<div className="mb-[clamp(40px,4.45vw,64px)] grid gap-y-6 lg:grid-cols-[5fr_7fr]">
					<h2 className="title-2">Contactează-ne</h2>
					<div className="lg:pl-[clamp(32px,4.45vw,64px)]">
						<h3 className="lead mb-2">Trimite-ne un mesaj</h3>
						<p className="copy max-w-[32em]">
							Trimiteți-ne un mesaj folosind formularul nostru și vom reveni cu un răspuns în cel mai scurt
							timp posibil.
						</p>
					</div>
				</div>

				<div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
					<div className="flex flex-col bg-navy text-white max-lg:order-2">
						<Photo
							src="/images/fillers/services/measurement.webp"
							alt=""
							sizes="(min-width: 1288px) 720px, 100vw"
							className="flex-1 max-lg:aspect-[3/2] max-lg:flex-none lg:min-h-[300px]"
							imageClassName="object-[12%_50%]"
							settle
						/>
						<div className="flex flex-col gap-5 p-[clamp(28px,3.4vw,48px)]">
							<ContactLinks />
							<div className="flex flex-wrap gap-x-2.5 gap-y-1 sm:gap-x-7">
								<SocialLinks className="gap-[7px] text-base sm:gap-2.5 sm:text-[19px]" />
							</div>
						</div>
					</div>

					<ContactForm />
				</div>
			</div>
		</section>
	);
}
