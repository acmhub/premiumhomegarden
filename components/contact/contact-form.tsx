"use client";

import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { toast } from "react-toastify";
import LoadingIcon from "@/components/ui/loading-icon";
import { sendContactEmail } from "@/lib/contact-email";
import { validateContactForm, type ContactFormErrors } from "@/lib/contact-validation";
import FormField from "./form-field";

interface ContactFormProps {
	/** `page` is the roomier version on the contact page, where the form follows the page title. */
	variant?: "section" | "page";
}

export default function ContactForm({ variant = "section" }: ContactFormProps) {
	const isPage = variant === "page";
	const Heading = isPage ? "h2" : "h3";
	const [errors, setErrors] = useState<ContactFormErrors>({});
	const [isLoading, setIsLoading] = useState(false);

	const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const form = event.currentTarget;
		const formData = new FormData(form);
		const newErrors = validateContactForm(formData);
		const [firstInvalidField] = Object.keys(newErrors);

		// The messages must be in the page before the focus moves, so that the field scrolls to its final position.
		flushSync(() => setErrors(newErrors));

		if (firstInvalidField) {
			form.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)?.focus();
			return;
		}

		setIsLoading(true);

		try {
			await sendContactEmail(form);
			toast.success(
				`Îți mulțumim pentru mesaj ${formData.get("name")}! Echipa noastră îți va răspunde în cel mai scurt timp posibil.`
			);
			form.reset();
		} catch (error) {
			toast.error("Ne pare rău, s-a produs o eroare. Te rugăm să încerci mai târziu.");
			console.error(error);
		} finally {
			setIsLoading(false);
		}
	};

	const clearError = (name: keyof ContactFormErrors) => () => {
		if (errors[name]) setErrors({ ...errors, [name]: undefined });
	};

	const fieldProps = { reserveErrorSpace: isPage };

	return (
		<form
			className={`flex flex-col bg-white p-[clamp(32px,4.45vw,64px)] max-lg:pl-[clamp(24px,6vw,48px)] ${isPage ? "gap-3" : "gap-6"}`}
			onSubmit={handleSubmit}
			noValidate
		>
			<Heading className={`title-3 ${isPage ? "mb-3 !text-2xl" : ""}`}>Completează Formularul</Heading>

			<FormField
				label="Nume"
				name="name"
				autoComplete="name"
				error={errors.name}
				onInput={clearError("name")}
				{...fieldProps}
			/>

			<div className={`grid gap-x-6 sm:grid-cols-2 ${isPage ? "gap-y-3" : "gap-y-6"}`}>
				<FormField
					label="Email"
					name="email"
					type="email"
					autoComplete="email"
					error={errors.email}
					onInput={clearError("email")}
					{...fieldProps}
				/>
				<FormField label="Numar de telefon" name="phone_number" type="tel" autoComplete="tel" {...fieldProps} />
			</div>

			<FormField
				label="Subiect"
				name="subject"
				error={errors.subject}
				onInput={clearError("subject")}
				{...fieldProps}
			/>
			<FormField
				label="Mesaj"
				name="message"
				rows={isPage ? 4 : 3}
				error={errors.message}
				onInput={clearError("message")}
				{...fieldProps}
			/>

			<button
				type="submit"
				className={`btn btn-navy min-w-44 self-start ${isPage ? "mt-2" : ""}`}
				aria-busy={isLoading}
				aria-label={isLoading ? "Trimite" : undefined}
			>
				{isLoading ? <LoadingIcon /> : "Trimite"}
			</button>
		</form>
	);
}
