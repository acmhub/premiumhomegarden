import { HiOutlineMailOpen } from "react-icons/hi";
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
import { emailLink, phoneLink } from "@/data/socials";

const contacts = [
	{ ...phoneLink, Icon: HiOutlinePhoneArrowDownLeft, title: "Număr de telefon" },
	{ ...emailLink, Icon: HiOutlineMailOpen, title: "Adresă de mail" },
];

export default function ContactLinks({ linkClassName }: { linkClassName: string }) {
	return contacts.map(({ href, Icon, title, label }) => (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className={`flex items-center group w-fit ${linkClassName}`}
			key={href}
		>
			<div className="bg-gunmetal text-white group-hover:bg-charcoal group-hover:text-khaki transition rounded p-2">
				<Icon className="h-6 w-6" />
			</div>

			<div className="font-cinzel">
				<p>{title}</p>
				<p className="text-lg">{label}</p>
			</div>
		</a>
	));
}
