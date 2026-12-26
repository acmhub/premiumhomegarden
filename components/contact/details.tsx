import { socialNetworks } from "@/data/socials";
import ContactLinks from "./contact-links";

export default function Details() {
	return (
		<>
			<div className="space-y-5 mt-5">
				<ContactLinks linkClassName="gap-5" />
			</div>

			<div>
				<h2 className="text-2xl">Urmărește-ne</h2>
				<div className="flex items-center gap-5 mt-5">
					{socialNetworks.map(({ href, Icon, label }) => (
						<a
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
							className="bg-gunmetal text-white hover:bg-charcoal hover:text-khaki transition rounded p-2"
							key={href}
						>
							<Icon className="h-6 w-6" />
						</a>
					))}
				</div>
			</div>
		</>
	);
}
