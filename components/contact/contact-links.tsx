import { emailLink, phoneLink } from "@/data/socials";

const contacts = [
	{ ...phoneLink, title: "Număr de telefon" },
	{ ...emailLink, title: "Adresă de mail" },
];

/** Phone number and email address, in large type on a navy background. */
export default function ContactLinks() {
	return contacts.map(({ href, title, label }) => (
		<a href={href} className="group" key={href}>
			<span className="block text-lg text-white/[0.72]">{title}</span>
			<span className="text-[30px] leading-[1.3] transition-colors duration-[250ms] [overflow-wrap:anywhere] group-hover:text-gold-light">
				{label}
			</span>
		</a>
	));
}
