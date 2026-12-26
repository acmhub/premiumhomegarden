"use client";

import { useState, type FormEvent } from "react";
import { flushSync } from "react-dom";
import { toast } from "react-toastify";
import LoadingIcon from "@/components/ui/loading-icon";
import { sendContactEmail } from "@/lib/contact-email";
import { validateContactForm, type ContactFormErrors } from "@/lib/contact-validation";
import FormField from "./form-field";

export default function ContactForm() {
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

	return (
		<form
			className="card lg:max-w-lg max-lg:mx-auto lg:ml-auto max-lg:px-5 space-y-5"
			onSubmit={handleSubmit}
			id="contact-form"
		>
			<div className="text-2xl text-center font-cinzel">Completează Formularul</div>

			<div>
				<FormField label="Nume" name="name" error={errors.name} />
			</div>

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
				<FormField label="Email" name="email" error={errors.email} />
				<FormField label="Numar de telefon" name="phone_number" />
			</div>

			<FormField label="Subiect" name="subject" error={errors.subject} />
			<FormField label="Mesaj" name="message" error={errors.message} multiline />

			<button
				type="submit"
				className="button button-gunmetal rounded-md text-center w-full"
				aria-busy={isLoading}
				aria-label={isLoading ? "Trimite" : undefined}
			>
				{isLoading ? <LoadingIcon /> : "Trimite"}
			</button>
		</form>
	);
}
