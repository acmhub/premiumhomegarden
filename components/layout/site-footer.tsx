import Image from "next/image";
import Link from "next/link";
import { navRoutes, productLinks } from "@/data/routes";
import socials from "@/data/socials";
import { SITE_NAME } from "@/lib/site";

const legalLinks = [
	{ path: "/politica-confidentialitate", label: "Politica de Confidențialitate" },
	{ path: "/politica-cookies", label: "Politica de Cookies" },
];

function FooterHeading({ children }: { children: React.ReactNode }) {
	return (
		<h3 className="text-lg border-[3px] border-khaki border-y-transparent border-r-transparent mb-5 pl-2.5">
			{children}
		</h3>
	);
}

export default function SiteFooter() {
	return (
		<footer className="bg-gradient-to-b from-gunmetal to-charcoal to-60% text-white pt-16 pb-20 lg:pb-8">
			<div className="container">
				<Link href="/" aria-label="Acasă" className="block w-fit mx-auto">
					<Image src="/images/logo.svg" alt="" height={128} width={128} />
				</Link>

				<div className="flex max-lg:flex-col gap-10 my-10">
					<div className="grow">
						<FooterHeading>Navigație</FooterHeading>

						<ul className="space-y-2.5">
							{navRoutes.map(({ path, label }) => (
								<li key={path}>
									<Link className="footer-link" href={path}>
										{label}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div className="grow">
						<FooterHeading>Produse</FooterHeading>

						<div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-2.5">
							{productLinks.map(({ path, label }) => (
								<Link href={path} className="footer-link" key={path}>
									{label}
								</Link>
							))}
						</div>
					</div>

					<div className="grow">
						<FooterHeading>Contact</FooterHeading>

						<ul className="space-y-2.5">
							{socials.map(({ href, Icon, label }) => (
								<li key={href}>
									<a
										href={href}
										target="_blank"
										rel="noopener noreferrer"
										className="footer-link gap-2.5"
									>
										<Icon className="h-4 w-4" />
										<p className="text-base">{label}</p>
									</a>
								</li>
							))}
						</ul>
					</div>
				</div>

				<div className="flex flex-wrap items-end justify-between gap-10">
					<div className="flex max-sm:flex-col flex-wrap gap-2.5">
						{legalLinks.map(({ path, label }) => (
							<Link
								className="text-xs text-neutral-400 hover:text-white hover:underline"
								href={path}
								key={path}
							>
								{label}
							</Link>
						))}
					</div>

					<p className="font-cinzel text-xs text-neutral-400 text-center lg:text-right">
						&copy; {SITE_NAME} {new Date().getFullYear()}
					</p>
				</div>
			</div>
		</footer>
	);
}
