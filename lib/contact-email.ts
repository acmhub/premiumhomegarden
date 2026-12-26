const SERVICE_ID = process.env.NEXT_PUBLIC_EJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EJS_USER_ID;

/** Sends the form through EmailJS. The SDK loads on first use, as most visitors never submit the form. */
export async function sendContactEmail(form: HTMLFormElement) {
	if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) throw new Error("EmailJS is not configured.");

	const { sendForm } = await import("@emailjs/browser");
	await sendForm(SERVICE_ID, TEMPLATE_ID, form, { publicKey: PUBLIC_KEY });
}
