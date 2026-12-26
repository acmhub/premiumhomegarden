import ContactForm from "@/components/contact/contact-form";
import ContactLinks from "@/components/contact/contact-links";
import HoverCircle from "@/components/ui/hover-circle";
import LineSeparator from "@/components/ui/line-separator";
import { socialNetworks } from "@/data/socials";

export default function Contact() {
	return (
		<section className="relative pb-20">
			<h2 className="text-center">Contactează-ne</h2>
			<LineSeparator />

			<div className="container grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
				<div className="col-span-1 my-auto">
					<div>
						<h2 className="font-cinzel mb-4">Trimite-ne un mesaj</h2>
						<p className="lg:max-w-lg">
							Trimiteți-ne un mesaj folosind formularul nostru și vom reveni cu un răspuns în cel mai
							scurt timp posibil.
						</p>
					</div>

					<div className="my-20 space-y-8">
						<ContactLinks linkClassName="space-x-4" />
					</div>

					<div className="flex items-center space-x-4">
						{socialNetworks.map(({ href, Icon, label }) => (
							<a
								href={href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={label}
								className="relative group text-khaki hover:text-white duration-150 p-2"
								key={href}
							>
								<Icon className="relative h-5 w-5 z-10" />
								<HoverCircle />
							</a>
						))}
					</div>
				</div>

				<div className="col-span-1">
					<ContactForm />
				</div>
			</div>
		</section>
	);
}
