import { IoMailOpenOutline } from "react-icons/io5";
import { HiOutlinePhoneArrowDownLeft } from "react-icons/hi2";
import { SiFacebook, SiInstagram, SiWhatsapp } from "react-icons/si";
import type { SocialLink } from "@/types";

const socials: SocialLink[] = [
	{
		href: "mailto:solution.phg@gmail.com",
		Icon: IoMailOpenOutline,
		label: "solution.phg@gmail.com",
	},
	{
		href: "tel:+40767858360",
		Icon: HiOutlinePhoneArrowDownLeft,
		label: "+40 767 858 360",
	},
	{
		href: "https://www.facebook.com/Premium-Home-Garden-Solutions-107377011425838/",
		Icon: SiFacebook,
		label: "Facebook",
	},
	{
		href: "https://www.instagram.com/premium_homeandgarden/",
		Icon: SiInstagram,
		label: "Instagram",
	},
	{
		href: "https://wa.me/40767858360",
		Icon: SiWhatsapp,
		label: "Whatsapp",
	},
];

export const [emailLink, phoneLink, ...socialNetworks] = socials;

export default socials;
