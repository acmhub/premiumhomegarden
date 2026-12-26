import { socialNetworks } from "@/data/socials";

export default function SocialLinks({ className }: { className: string }) {
	return socialNetworks.map(({ href, Icon, label }) => (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			className={`inline-flex min-h-11 items-center font-medium transition-colors duration-[250ms] hover:text-gold-light ${className}`}
			key={href}
		>
			<Icon size={20} className="flex-none text-gold" aria-hidden="true" />
			{label}
		</a>
	));
}
